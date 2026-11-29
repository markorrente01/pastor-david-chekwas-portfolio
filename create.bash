
#!/usr/bin/env bash
set -Eeuo pipefail

echo "============================================"
echo " DAVID CHEKWAS — FOOTER REFINEMENT"
echo "============================================"

ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || {
  echo "ERROR: Run this script inside your project."
  exit 1
}
cd "$ROOT"

if [[ ! -f package.json || ! -d src ]]; then
  echo "ERROR: Invalid project root."
  exit 1
fi

FOOTER_FILE="$(python - <<'PY'
from pathlib import Path

matches = []

for path in Path("src").rglob("PublicFooter.tsx"):
    source = path.read_text(encoding="utf-8")
    if "export function PublicFooter()" in source:
        matches.append(path.as_posix())

if len(matches) != 1:
    raise SystemExit(
        f"Expected one PublicFooter component, found {len(matches)}"
    )

print(matches[0])
PY
)"

echo "Target: $FOOTER_FILE"

python - "$FOOTER_FILE" <<'PY'
from pathlib import Path
import sys

path = Path(sys.argv[1])
source = path.read_text(encoding="utf-8")

# Remove the duplicated footer CTA section.
opening_marker = (
    '        <div className="relative border-b '
    'border-white/15 pb-12 pt-20'
)
grid_marker = '        <div className="grid gap-12 py-12'

opening_start = source.find(opening_marker)
grid_start = source.find(grid_marker)

if opening_start == -1 or grid_start == -1:
    raise SystemExit(
        "Could not locate the footer CTA and content grid. "
        "No file changes made."
    )

if opening_start >= grid_start:
    raise SystemExit("Unexpected footer section order. No file changes made.")

source = source[:opening_start] + source[grid_start:]

# Convert the footer to a two-column brand/navigation layout.
old_grid = (
    'className="grid gap-12 py-12 sm:py-16 '
    'lg:grid-cols-[.8fr_1.2fr_.85fr] lg:gap-14"'
)
new_grid = (
    'className="grid gap-12 py-12 sm:py-16 '
    'lg:grid-cols-[.9fr_1.1fr] lg:gap-20"'
)

if source.count(old_grid) != 1:
    raise SystemExit("Could not identify the footer grid. No file changes made.")

source = source.replace(old_grid, new_grid, 1)

# Place the animated globe beneath David's brand identity.
brand_anchor = '''            <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
              Think bigger. Lead differently. Build what matters.
            </p>
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">'''

globe_markup = '''            <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
              Think bigger. Lead differently. Build what matters.
            </p>

            <div
              data-footer-reveal
              className="mt-8 flex items-center gap-5"
            >
              <div
                aria-hidden="true"
                data-footer-orbit
                className="footer-orbit pointer-events-none relative aspect-square w-32 shrink-0 sm:w-40"
              >
                <div className="footer-orbit__core" />

                <div className="footer-orbit__track footer-orbit__track--outer">
                  <span className="footer-orbit__particle footer-orbit__particle--outer" />
                </div>

                <div className="footer-orbit__track footer-orbit__track--middle">
                  <span className="footer-orbit__particle footer-orbit__particle--middle" />
                </div>

                <div className="footer-orbit__track footer-orbit__track--inner">
                  <span className="footer-orbit__particle footer-orbit__particle--inner" />
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-[9px] font-medium tracking-[0.18em] text-brand-gold/80">
                  BASED IN AFRICA
                </p>

                <p className="mt-2 font-display text-lg font-medium leading-tight text-white sm:text-xl">
                  Speaking globally.
                </p>

                <p className="mt-2 max-w-[150px] text-xs leading-5 text-white/40">
                  Ideas and conversations without borders.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">'''

if source.count(brand_anchor) != 1:
    raise SystemExit("Could not locate the brand area. No file changes made.")

source = source.replace(brand_anchor, globe_markup, 1)

# Remove the duplicated CONNECT column.
connect_marker = '''          <div
            data-footer-reveal
            className="flex flex-col items-start border-t border-white/15 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0"
          >'''

connect_start = source.find(connect_marker)

grid_end_marker = '''        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 py-7'''

grid_end = source.find(grid_end_marker, connect_start)

if connect_start == -1 or grid_end == -1:
    raise SystemExit("Could not locate the Connect column. No file changes made.")

source = source[:connect_start] + source[grid_end:]

# Validate the actual JSX globe element, not every selector reference.
checks = {
    "globe JSX element": source.count(
        'className="footer-orbit pointer-events-none relative aspect-square'
    ) == 1,
    "outer orbit": "footer-orbit__track--outer" in source,
    "middle orbit": "footer-orbit__track--middle" in source,
    "inner orbit": "footer-orbit__track--inner" in source,
    "Africa label": "BASED IN AFRICA" in source,
    "global speaking message": "Speaking globally." in source,
    "footer navigation": 'aria-label="Footer navigation"' in source,
    "copyright": "All rights reserved." in source,
    "old CTA removed": "THE NEXT CHAPTER STARTS HERE" not in source,
    "old conversation button removed": "Start a conversation" not in source,
    "old Connect column removed": "Have something meaningful in mind?" not in source,
}

failed = [name for name, passed in checks.items() if not passed]

if failed:
    raise SystemExit(
        "Validation failed: " + ", ".join(failed) +
        ". No file changes made."
    )

path.write_text(source, encoding="utf-8")
print("Footer JSX updated successfully.")
print("Removed duplicate footer CTA and Connect column.")
print("Relocated the animated globe into the brand area.")
print("Preserved navigation and copyright.")
PY

echo ""
echo "============================================"
echo " RUNNING ESLINT"
echo "============================================"

if node -e "process.exit(require('./package.json').scripts?.lint ? 0 : 1)"; then
  npm run lint
else
  npx eslint src
fi

echo ""
echo "============================================"
echo " RUNNING PRODUCTION BUILD"
echo "============================================"

npm run build

echo ""
echo "============================================"
echo " FOOTER REFINEMENT COMPLETE"
echo "============================================"

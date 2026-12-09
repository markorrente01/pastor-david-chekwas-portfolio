
#!/usr/bin/env bash
set -Eeuo pipefail

echo ""
echo "========================================"
echo " DAVID CHEKWAS — BACKUP CLEANUP"
echo "========================================"

# Ensure execution from project root
if [[ ! -f "package.json" || ! -d "src" || ! -d ".git" ]]; then
  echo "ERROR: Run this script from the project root."
  exit 1
fi

echo "Project root validated."
echo ""

# Find all .backups directories, excluding node_modules
mapfile -d '' BACKUP_DIRS < <(
  find . \
    -type d \
    -name ".backups" \
    -not -path "./node_modules/*" \
    -not -path "./.git/*" \
    -prune \
    -print0
)

if [[ ${#BACKUP_DIRS[@]} -eq 0 ]]; then
  echo "No .backups directories found."
  exit 0
fi

echo "The following backup directories will be deleted:"
echo ""

for dir in "${BACKUP_DIRS[@]}"; do
  du -sh "$dir"
done

echo ""
read -r -p "Permanently delete all listed backup directories? (y/N): " CONFIRM

if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
  echo "Cleanup cancelled."
  exit 0
fi

echo ""

for dir in "${BACKUP_DIRS[@]}"; do
  rm -rf -- "$dir"
  echo "Deleted: $dir"
done

echo ""
echo "========================================"
echo " BACKUP CLEANUP COMPLETED"
echo "========================================"


#!/usr/bin/env bash

set -Eeuo pipefail

# ============================================================
# DAVID CHEKWAS PORTFOLIO
# FEATURE: SPEAKING TOPICS MANAGEMENT
# ============================================================

ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$ROOT"

if [[ ! -f "package.json" || ! -d "src" ]]; then
  echo "ERROR: Run this script from the project root."
  exit 1
fi

FEATURE="src/features/admin/speaking-topics"
ROUTER="src/app/router.tsx"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP=".feature-backups/speaking-topics-$TIMESTAMP"

if [[ ! -f "$ROUTER" ]]; then
  echo "ERROR: Router not found: $ROUTER"
  exit 1
fi

mkdir -p "$BACKUP"

if [[ -d "$FEATURE" ]]; then
  echo "Backing up existing Speaking Topics feature..."
  cp -R "$FEATURE" "$BACKUP/speaking-topics"
fi

cp "$ROUTER" "$BACKUP/router.tsx"

echo "Creating Speaking Topics feature..."

mkdir -p "$FEATURE/types" "$FEATURE/data" "$FEATURE/pages"

# ------------------------------------------------------------
# TYPES
# ------------------------------------------------------------

cat > "$FEATURE/types/speaking-topic.types.ts" <<'EOF'
export type TopicStatus = "draft" | "published" | "archived";

export interface SpeakingTopic {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  status: TopicStatus;
  featured: boolean;
  order: number;
}

export interface SpeakingTopicFormValues {
  title: string;
  summary: string;
  description: string;
  status: TopicStatus;
  featured: boolean;
}
EOF

# ------------------------------------------------------------
# MOCK DATA
# ------------------------------------------------------------

cat > "$FEATURE/data/speaking-topics.mock.ts" <<'EOF'
import type { SpeakingTopic } from "../types/speaking-topic.types";

export const initialSpeakingTopics: SpeakingTopic[] = [
  {
    id: "topic-1",
    title: "The Future of Leadership",
    slug: "the-future-of-leadership",
    summary: "Leading when the old rules no longer work.",
    description:
      "An exploration of modern leadership, organisational change, and the evolving responsibilities of leaders in a changing world.",
    status: "published",
    featured: true,
    order: 1,
  },
  {
    id: "topic-2",
    title: "Beyond the Startup Mindset",
    slug: "beyond-the-startup-mindset",
    summary: "Building businesses that outgrow their founders.",
    description:
      "A practical discussion about sustainable growth, business systems, and building organisations that can scale beyond their founders.",
    status: "published",
    featured: true,
    order: 2,
  },
  {
    id: "topic-3",
    title: "The Strategy Advantage",
    slug: "the-strategy-advantage",
    summary: "Stop being busy. Start being intentional.",
    description:
      "Understanding how intentional decisions, strategic thinking, and clear priorities create a meaningful competitive advantage.",
    status: "published",
    featured: false,
    order: 3,
  },
  {
    id: "topic-4",
    title: "Rethinking Business in the Digital Age",
    slug: "rethinking-business-in-the-digital-age",
    summary: "The future won't wait for your organisation to catch up.",
    description:
      "Examining digital transformation, innovation, and how organisations can adapt to changing technologies and customer expectations.",
    status: "draft",
    featured: false,
    order: 4,
  },
  {
    id: "topic-5",
    title: "The Human Side of Business",
    slug: "the-human-side-of-business",
    summary: "People build businesses. Leadership determines what they become.",
    description:
      "A conversation about people, workplace culture, trust, and the human decisions behind successful organisations.",
    status: "draft",
    featured: false,
    order: 5,
  },
];
EOF

# ------------------------------------------------------------
# ADMIN PAGE
# ------------------------------------------------------------

cat > "$FEATURE/pages/AdminSpeakingTopicsPage.tsx" <<'EOF'
import { useMemo, useState } from "react";
import {
  Archive,
  Check,
  Eye,
  FileText,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";

import { initialSpeakingTopics } from "../data/speaking-topics.mock";
import type {
  SpeakingTopic,
  SpeakingTopicFormValues,
  TopicStatus,
} from "../types/speaking-topic.types";

type FilterValue = "all" | TopicStatus;

const emptyForm: SpeakingTopicFormValues = {
  title: "",
  summary: "",
  description: "",
  status: "draft",
  featured: false,
};

function createSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const statusStyles: Record<TopicStatus, string> = {
  published: "bg-emerald-50 text-emerald-700",
  draft: "bg-amber-50 text-amber-700",
  archived: "bg-gray-100 text-gray-600",
};

interface TopicFormProps {
  initialValues: SpeakingTopicFormValues;
  editing: boolean;
  onClose: () => void;
  onSave: (values: SpeakingTopicFormValues) => void;
}

function TopicForm({
  initialValues,
  editing,
  onClose,
  onSave,
}: TopicFormProps) {
  const [values, setValues] = useState(initialValues);

  function updateField<K extends keyof SpeakingTopicFormValues>(
    field: K,
    value: SpeakingTopicFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.title.trim() || !values.summary.trim()) return;

    onSave({
      ...values,
      title: values.title.trim(),
      summary: values.summary.trim(),
      description: values.description.trim(),
    });
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#eeece6] px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-[#24231f]">
              {editing ? "Edit speaking topic" : "Create speaking topic"}
            </h2>
            <p className="mt-1 text-xs text-[#89867d]">
              Manage the content displayed on the website.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="grid size-9 place-items-center rounded-lg text-[#77746d] hover:bg-[#f3f1eb]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 px-6 py-6">
          <div>
            <label className="mb-2 block text-xs font-medium text-[#55534d]">
              Topic title *
            </label>
            <input
              required
              value={values.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="e.g. The Future of Leadership"
              className="w-full rounded-lg border border-[#e5e2da] px-4 py-3 text-sm outline-none focus:border-[#c99b42]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#55534d]">
              Short summary *
            </label>
            <input
              required
              value={values.summary}
              onChange={(event) => updateField("summary", event.target.value)}
              placeholder="A short description of this speaking topic"
              className="w-full rounded-lg border border-[#e5e2da] px-4 py-3 text-sm outline-none focus:border-[#c99b42]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#55534d]">
              Full description
            </label>
            <textarea
              rows={5}
              value={values.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              placeholder="Describe what this topic covers..."
              className="w-full resize-y rounded-lg border border-[#e5e2da] px-4 py-3 text-sm outline-none focus:border-[#c99b42]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#55534d]">
              Publication status
            </label>
            <select
              value={values.status}
              onChange={(event) =>
                updateField("status", event.target.value as TopicStatus)
              }
              className="w-full rounded-lg border border-[#e5e2da] bg-white px-4 py-3 text-sm outline-none focus:border-[#c99b42]"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#eeece6] p-4">
            <input
              type="checkbox"
              checked={values.featured}
              onChange={(event) =>
                updateField("featured", event.target.checked)
              }
              className="size-4 accent-[#c99b42]"
            />
            <span>
              <span className="block text-sm font-medium text-[#33322d]">
                Feature this topic
              </span>
              <span className="mt-1 block text-xs text-[#89867d]">
                Highlight this topic on the public website.
              </span>
            </span>
          </label>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#eeece6] px-6 py-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#e5e2da] px-4 py-2.5 text-sm font-medium text-[#55534d] hover:bg-[#f7f6f2]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-[#25241f] px-5 py-2.5 text-sm font-medium text-white hover:bg-black"
          >
            <Check size={16} />
            {editing ? "Save changes" : "Create topic"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminSpeakingTopicsPage() {
  const [topics, setTopics] = useState(initialSpeakingTopics);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState<SpeakingTopic | null>(null);

  const filteredTopics = useMemo(() => {
    return topics
      .filter((topic) => {
        const matchesFilter =
          filter === "all" || topic.status === filter;

        const query = search.trim().toLowerCase();

        const matchesSearch =
          !query ||
          topic.title.toLowerCase().includes(query) ||
          topic.summary.toLowerCase().includes(query);

        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => a.order - b.order);
  }, [topics, search, filter]);

  const counts = useMemo(
    () => ({
      all: topics.length,
      published: topics.filter((topic) => topic.status === "published").length,
      draft: topics.filter((topic) => topic.status === "draft").length,
      archived: topics.filter((topic) => topic.status === "archived").length,
    }),
    [topics],
  );

  function openCreateForm() {
    setEditingTopic(null);
    setFormOpen(true);
  }

  function openEditForm(topic: SpeakingTopic) {
    setEditingTopic(topic);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingTopic(null);
  }

  function saveTopic(values: SpeakingTopicFormValues) {
    if (editingTopic) {
      setTopics((current) =>
        current.map((topic) =>
          topic.id === editingTopic.id
            ? {
                ...topic,
                ...values,
                slug: createSlug(values.title),
              }
            : topic,
        ),
      );
    } else {
      setTopics((current) => [
        ...current,
        {
          id: `topic-${Date.now()}`,
          ...values,
          slug: createSlug(values.title),
          order: current.length + 1,
        },
      ]);
    }

    closeForm();
  }

  function deleteTopic(topic: SpeakingTopic) {
    const confirmed = window.confirm(
      `Delete "${topic.title}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setTopics((current) =>
      current.filter((item) => item.id !== topic.id),
    );
  }

  function toggleFeatured(topic: SpeakingTopic) {
    setTopics((current) =>
      current.map((item) =>
        item.id === topic.id
          ? { ...item, featured: !item.featured }
          : item,
      ),
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-semibold tracking-[.18em] text-[#a18a5c]">
            CONTENT MANAGEMENT
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#25241f]">
            Speaking topics
          </h1>
          <p className="mt-2 text-sm text-[#858178]">
            Manage the subjects David speaks about.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#25241f] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-black"
        >
          <Plus size={17} />
          Add topic
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "All topics", value: counts.all, icon: FileText },
          { label: "Published", value: counts.published, icon: Eye },
          { label: "Drafts", value: counts.draft, icon: Pencil },
          { label: "Archived", value: counts.archived, icon: Archive },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-[#eae8e2] bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#858178]">{label}</span>
              <Icon size={17} className="text-[#b39a68]" />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums text-[#292821]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[#eae8e2] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#eeece6] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "All topics"],
                ["published", "Published"],
                ["draft", "Drafts"],
                ["archived", "Archived"],
              ] as const
            ).map(([value, label]) => (
              <button
                type="button"
                key={value}
                onClick={() => setFilter(value)}
                className={[
                  "rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                  filter === value
                    ? "bg-[#25241f] text-white"
                    : "bg-[#f5f4ef] text-[#77746d] hover:bg-[#eeece5]",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99958b]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search topics..."
              className="w-full rounded-lg border border-[#e8e5dd] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#c99b42]"
            />
          </div>
        </div>

        <div className="divide-y divide-[#eeece6]">
          {filteredTopics.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <FileText
                size={28}
                className="mx-auto text-[#c5c0b5]"
              />
              <p className="mt-3 text-sm font-medium text-[#55534d]">
                No speaking topics found
              </p>
              <p className="mt-1 text-xs text-[#99958b]">
                Try another search or create a new topic.
              </p>
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col gap-4 p-5 transition-colors hover:bg-[#fcfbf8] sm:flex-row sm:items-center"
              >
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f5f1e7] text-[#a98b50]">
                  <FileText size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#302f29]">
                      {topic.title}
                    </h3>

                    {topic.featured && (
                      <span className="flex items-center gap-1 text-[10px] font-medium text-[#a17b35]">
                        <Star size={12} fill="currentColor" />
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="mt-1 line-clamp-2 text-xs text-[#858178]">
                    {topic.summary}
                  </p>

                  <p className="mt-2 text-[10px] text-[#aaa69c]">
                    /{topic.slug}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-medium capitalize ${statusStyles[topic.status]}`}
                  >
                    {topic.status}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title={
                        topic.featured
                          ? "Remove featured status"
                          : "Feature topic"
                      }
                      aria-label={
                        topic.featured
                          ? "Remove featured status"
                          : "Feature topic"
                      }
                      onClick={() => toggleFeatured(topic)}
                      className="grid size-9 place-items-center rounded-lg text-[#a18a5c] hover:bg-[#f5f1e7]"
                    >
                      <Star
                        size={16}
                        fill={topic.featured ? "currentColor" : "none"}
                      />
                    </button>

                    <button
                      type="button"
                      title="Edit topic"
                      aria-label={`Edit ${topic.title}`}
                      onClick={() => openEditForm(topic)}
                      className="grid size-9 place-items-center rounded-lg text-[#77746d] hover:bg-[#f0eee8]"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      title="Delete topic"
                      aria-label={`Delete ${topic.title}`}
                      onClick={() => deleteTopic(topic)}
                      className="grid size-9 place-items-center rounded-lg text-[#a16b60] hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#eeece6] px-5 py-4 text-xs text-[#99958b]">
          Showing {filteredTopics.length} of {topics.length} topics
        </div>
      </div>

      {formOpen && (
        <TopicForm
          initialValues={editingTopic ?? emptyForm}
          editing={Boolean(editingTopic)}
          onClose={closeForm}
          onSave={saveTopic}
        />
      )}
    </div>
  );
}
EOF

# ------------------------------------------------------------
# ROUTER INTEGRATION
# ------------------------------------------------------------

echo "Connecting Speaking Topics route..."

python - <<'PY'
from pathlib import Path
import re
import sys

router = Path("src/app/router.tsx")
source = router.read_text(encoding="utf-8")

component_import = (
    'import { AdminSpeakingTopicsPage } from '
    '"../features/admin/speaking-topics/pages/AdminSpeakingTopicsPage";'
)

if "AdminSpeakingTopicsPage" not in source:
    anchor = (
        'import { AdminPagesPage } from '
        '"../features/admin/pages/pages/AdminPagesPage";'
    )

    if anchor not in source:
        print("ERROR: Could not safely identify the admin imports.")
        sys.exit(1)

    source = source.replace(anchor, anchor + "\n" + component_import, 1)

if re.search(
    r'path:\s*["\']speaking-topics["\'].*?AdminSpeakingTopicsPage',
    source,
    re.S,
):
    print("Speaking Topics route already connected.")
else:
    pattern = re.compile(
        r'\{\s*path:\s*["\']speaking-topics["\']\s*,'
        r'\s*element:\s*<AdminSectionPage\s*/>\s*\}'
    )

    replacement = (
        '{ path: "speaking-topics", '
        'element: <AdminSpeakingTopicsPage /> }'
    )

    source, count = pattern.subn(replacement, source, count=1)

    if count != 1:
        print(
            "ERROR: Could not safely replace the Speaking Topics "
            "placeholder route."
        )
        print("No router changes were written.")
        sys.exit(1)

router.write_text(source, encoding="utf-8")
print("Speaking Topics route connected.")
PY

echo
echo "Running feature ESLint..."

npx eslint \
  "$FEATURE" \
  "$ROUTER"

echo
echo "Running production build..."

npm run build

echo
echo "============================================================"
echo "SPEAKING TOPICS FEATURE CREATED"
echo "============================================================"
echo "Backup: $BACKUP"
echo "Route: /admin/speaking-topics"
echo
echo "Note: This feature currently uses in-memory mock data."
echo "Changes will reset when the page is refreshed."
echo "============================================================"

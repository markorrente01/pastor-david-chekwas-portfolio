import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";

import { initialPagesData } from "../data/pages.mock";
import type { PageKey, WebsitePagesData } from "../types/pages.types";

const pageOptions: Array<{ key: PageKey; label: string; description: string }> = [
  {
    key: "home",
    label: "Home",
    description: "Homepage hero and introductory content.",
  },
  {
    key: "about",
    label: "About",
    description: "Introduction and biography content.",
  },
  {
    key: "contact",
    label: "Contact",
    description: "Contact page messaging and form labels.",
  },
];

const longTextFields = new Set([
  "supportingText",
  "introduction",
  "biography",
  "additionalNote",
]);

function formatFieldLabel(field: string): string {
  return field
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (character) => character.toUpperCase());
}

export function AdminPagesPage() {
  const [activePage, setActivePage] = useState<PageKey>("home");
  const [draft, setDraft] = useState<WebsitePagesData>(initialPagesData);
  const [saved, setSaved] = useState<WebsitePagesData>(initialPagesData);
  const [hasSaved, setHasSaved] = useState(false);

  const currentPage = draft[activePage];

  function updateField(field: string, value: string) {
    setDraft((current) => ({
      ...current,
      [activePage]: {
        ...current[activePage],
        [field]: value,
      },
    }));

    setHasSaved(false);
  }

  function saveChanges() {
    setSaved(draft);
    setHasSaved(true);
  }

  function discardChanges() {
    setDraft(saved);
    setHasSaved(false);
  }

  const activeOption = pageOptions.find(
    (option) => option.key === activePage,
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28A3D]">
            Website content
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#222]">
            Website Pages
          </h1>

          <p className="mt-2 text-sm text-[#77736C]">
            Update the text displayed across your public website.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={discardChanges}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E1D9] px-4 py-2.5 text-sm font-medium text-[#555] transition hover:bg-[#F5F2EB]"
          >
            <RotateCcw size={16} />
            Discard
          </button>

          <button
            type="button"
            onClick={saveChanges}
            className="inline-flex items-center gap-2 rounded-lg bg-[#222] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3A3A3A]"
          >
            <Save size={16} />
            Save changes
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="h-fit rounded-xl border border-[#E9E5DD] bg-white p-3">
          <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-[#999187]">
            Select a page
          </p>

          <div className="space-y-1">
            {pageOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setActivePage(option.key)}
                className={`w-full rounded-lg px-3 py-3 text-left transition ${
                  activePage === option.key
                    ? "bg-[#F5F2EB] text-[#222]"
                    : "text-[#77736C] hover:bg-[#FAF9F6]"
                }`}
              >
                <span className="block text-sm font-semibold">
                  {option.label}
                </span>

                <span className="mt-1 block text-xs leading-relaxed text-[#999187]">
                  {option.description}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="rounded-xl border border-[#E9E5DD] bg-white p-5 sm:p-7">
          <div className="mb-7 border-b border-[#EEEAE3] pb-5">
            <h2 className="text-lg font-semibold text-[#222]">
              {activeOption?.label} page content
            </h2>

            <p className="mt-1 text-sm text-[#888178]">
              Edit the content fields below.
            </p>
          </div>

          <div className="space-y-6">
            {Object.entries(currentPage).map(([field, value]) => (
              <div key={field}>
                <label
                  htmlFor={`page-field-${field}`}
                  className="mb-2 block text-sm font-medium text-[#444]"
                >
                  {formatFieldLabel(field)}
                </label>

                {longTextFields.has(field) ? (
                  <textarea
                    id={`page-field-${field}`}
                    value={value}
                    onChange={(event) =>
                      updateField(field, event.target.value)
                    }
                    rows={field === "biography" ? 7 : 4}
                    className="w-full resize-y rounded-lg border border-[#E5E1D9] bg-white px-4 py-3 text-sm text-[#333] outline-none transition placeholder:text-[#AAA] focus:border-[#B28A3D] focus:ring-2 focus:ring-[#B28A3D]/10"
                  />
                ) : (
                  <input
                    id={`page-field-${field}`}
                    type="text"
                    value={value}
                    onChange={(event) =>
                      updateField(field, event.target.value)
                    }
                    className="w-full rounded-lg border border-[#E5E1D9] bg-white px-4 py-3 text-sm text-[#333] outline-none transition focus:border-[#B28A3D] focus:ring-2 focus:ring-[#B28A3D]/10"
                  />
                )}
              </div>
            ))}
          </div>

          {hasSaved && (
            <p className="mt-6 text-sm font-medium text-emerald-700">
              Changes saved locally for this session.
            </p>
          )}

          <p className="mt-6 border-t border-[#EEEAE3] pt-5 text-xs text-[#999187]">
            Content currently uses frontend mock data. Changes are not yet
            connected to a backend.
          </p>
        </section>
      </div>
    </div>
  );
}

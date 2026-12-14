import { useState } from "react";
import {
  Check,
  ImagePlus,
  Link2,
  RotateCcw,
  Save,
  UserRound,
} from "lucide-react";

import { initialProfile } from "../data/profile.mock";
import type {
  SocialLinks,
  SpeakerProfile,
} from "../types/profile.types";

const socialFields: Array<{
  key: keyof SocialLinks;
  label: string;
  placeholder: string;
}> = [
  { key: "linkedin", label: "LinkedIn", placeholder: "LinkedIn profile URL" },
  { key: "instagram", label: "Instagram", placeholder: "Instagram profile URL" },
  { key: "youtube", label: "YouTube", placeholder: "YouTube channel URL" },
  { key: "x", label: "X", placeholder: "X profile URL" },
  { key: "website", label: "Website", placeholder: "Personal website URL" },
];

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
  placeholder,
}: FieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#444]">
        {label}
      </label>

      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full resize-y rounded-lg border border-[#E5E1D9] bg-white px-4 py-3 text-sm text-[#333] outline-none transition focus:border-[#B28A3D] focus:ring-2 focus:ring-[#B28A3D]/10"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-[#E5E1D9] bg-white px-4 py-3 text-sm text-[#333] outline-none transition focus:border-[#B28A3D] focus:ring-2 focus:ring-[#B28A3D]/10"
        />
      )}
    </div>
  );
}

interface SectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

function Section({ title, description, children }: SectionProps) {
  return (
    <section className="rounded-xl border border-[#E9E5DD] bg-white p-5 sm:p-7">
      <div className="mb-6 border-b border-[#EEEAE3] pb-5">
        <h2 className="text-lg font-semibold text-[#222]">{title}</h2>
        <p className="mt-1 text-sm text-[#888178]">{description}</p>
      </div>

      {children}
    </section>
  );
}

export function AdminProfilePage() {
  const [profile, setProfile] = useState<SpeakerProfile>(initialProfile);
  const [savedProfile, setSavedProfile] =
    useState<SpeakerProfile>(initialProfile);
  const [hasSaved, setHasSaved] = useState(false);

  function updateField<K extends keyof SpeakerProfile>(
    key: K,
    value: SpeakerProfile[K],
  ) {
    setProfile((current) => ({ ...current, [key]: value }));
    setHasSaved(false);
  }

  function updateSocial(key: keyof SocialLinks, value: string) {
    setProfile((current) => ({
      ...current,
      socialLinks: {
        ...current.socialLinks,
        [key]: value,
      },
    }));

    setHasSaved(false);
  }

  function updateHighlight(index: number, value: string) {
    setProfile((current) => ({
      ...current,
      highlights: current.highlights.map((highlight, currentIndex) =>
        currentIndex === index ? value : highlight,
      ),
    }));

    setHasSaved(false);
  }

  function handleImageChange(file: File | undefined) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      window.alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      window.alert("The image must be smaller than 5MB.");
      return;
    }

    updateField("profileImage", URL.createObjectURL(file));
  }

  function saveChanges() {
    setSavedProfile(profile);
    setHasSaved(true);
  }

  function discardChanges() {
    setProfile(savedProfile);
    setHasSaved(false);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28A3D]">
            Personal information
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#222]">
            Profile Management
          </h1>

          <p className="mt-2 text-sm text-[#77736C]">
            Manage the speaker's identity and contact information.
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

      <Section
        title="Profile identity"
        description="The primary information associated with the speaker."
      >
        <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)]">
          <div>
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#D8D1C5] bg-[#F5F2EB]">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt="Profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={48} className="text-[#B9B0A2]" />
              )}
            </div>

            <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E5E1D9] px-3 py-2.5 text-sm font-medium text-[#555] transition hover:bg-[#F5F2EB]">
              <ImagePlus size={16} />
              Choose photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) =>
                  handleImageChange(event.target.files?.[0])
                }
              />
            </label>

            <p className="mt-2 text-center text-xs text-[#999187]">
              Image files up to 5MB
            </p>
          </div>

          <div className="space-y-5">
            <Field
              label="Full name"
              value={profile.fullName}
              onChange={(value) => updateField("fullName", value)}
            />

            <Field
              label="Professional title"
              value={profile.professionalTitle}
              onChange={(value) => updateField("professionalTitle", value)}
            />

            <Field
              label="Location"
              value={profile.location}
              onChange={(value) => updateField("location", value)}
            />
          </div>
        </div>
      </Section>

      <Section
        title="Biography"
        description="Manage the introduction and full biography."
      >
        <div className="space-y-5">
          <Field
            label="Short introduction"
            value={profile.shortBio}
            onChange={(value) => updateField("shortBio", value)}
            multiline
          />

          <Field
            label="Full biography"
            value={profile.biography}
            onChange={(value) => updateField("biography", value)}
            multiline
          />
        </div>
      </Section>

      <Section
        title="Professional highlights"
        description="Manage the key statistics displayed on the website."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {profile.highlights.map((highlight, index) => (
            <Field
              key={index}
              label={`Highlight ${index + 1}`}
              value={highlight}
              onChange={(value) => updateHighlight(index, value)}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Contact information"
        description="Manage public and booking contact details."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Public email"
            value={profile.publicEmail}
            onChange={(value) => updateField("publicEmail", value)}
            placeholder="hello@example.com"
          />

          <Field
            label="Booking email"
            value={profile.bookingEmail}
            onChange={(value) => updateField("bookingEmail", value)}
            placeholder="bookings@example.com"
          />

          <Field
            label="Phone number"
            value={profile.phone}
            onChange={(value) => updateField("phone", value)}
            placeholder="Enter phone number"
          />
        </div>
      </Section>

      <Section
        title="Social profiles"
        description="Add the speaker's public social media links."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {socialFields.map((field) => (
            <div key={field.key} className="relative">
              <div className="pointer-events-none absolute left-3 top-[39px] text-[#999187]">
                <Link2 size={16} />
              </div>

              <div className="[&_input]:pl-10">
                <Field
                  label={field.label}
                  value={profile.socialLinks[field.key]}
                  onChange={(value) => updateSocial(field.key, value)}
                  placeholder={field.placeholder}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {hasSaved && (
        <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
          <Check size={16} />
          Changes saved locally for this session.
        </p>
      )}

      <p className="text-xs text-[#999187]">
        Profile changes currently use frontend mock data and are not yet
        connected to a backend.
      </p>
    </div>
  );
}

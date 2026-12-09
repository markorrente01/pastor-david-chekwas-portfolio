import { useLayoutEffect, useRef, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Globe2,
  Mic2,
  Network,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";

import { Container } from "../../../shared/ui/container";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "../schemas/contact.schema";
import { useSubmitContactInquiry } from "../hooks/useSubmitContactInquiry";
import { useContactPageAnimations } from "../hooks/useContactPageAnimations";

const defaultValues: ContactInquiryInput = {
  name: "",
  email: "",
  organisation: "",
  eventName: "",
  eventType: "General enquiry",
  eventDate: "",
  location: "",
  message: "",
};

const pathways = [
  {
    number: "01",
    title: "Speaking engagements",
    description:
      "Keynotes, conferences and conversations that challenge the room.",
    type: "Keynote speaking" as const,
    icon: Mic2,
  },
  {
    number: "02",
    title: "Corporate events",
    description:
      "Leadership sessions, business gatherings and organisational events.",
    type: "Corporate event" as const,
    icon: Globe2,
  },
  {
    number: "03",
    title: "Strategic partnerships",
    description:
      "Meaningful collaborations, initiatives and opportunities to build.",
    type: "Strategic partnership" as const,
    icon: Network,
  },
  {
    number: "04",
    title: "Something else?",
    description:
      "Have a different idea or question? Start the conversation here.",
    type: "General enquiry" as const,
    icon: Sparkles,
  },
];

const steps = [
  { number: "01", text: "Share what you have in mind." },
  { number: "02", text: "We review it and respond." },
  { number: "03", text: "We shape the conversation together." },
];

/** The seven fields a person types in. The enquiry type always has a value. */
const trackedFields = [
  "name",
  "email",
  "organisation",
  "eventName",
  "eventDate",
  "location",
  "message",
] as const;

const inputClass =
  "w-full rounded-none border-0 border-b border-[#111111]/20 bg-transparent px-0 py-4 text-sm text-[#111111] outline-none transition-colors placeholder:text-[#77736C]/65";

const labelClass =
  "mb-2 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77736C]";

const errorClass = "mt-2 text-xs text-red-700";

/** A form field with a gold line that draws itself on focus. */
function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="group relative">
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#A17A2F] transition-transform duration-500 ease-out group-focus-within:scale-x-100"
        />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Shown in place of the form after a successful submission. */
function Received({ onAgain }: { onAgain: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo("[data-received-ring]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9 })
        .fromTo("[data-received-check]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5 }, "-=0.2")
        .fromTo(
          "[data-received-copy] > *",
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1 },
          "-=0.3",
        );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      className="flex min-h-[460px] flex-col items-center justify-center text-center"
    >
      <svg viewBox="0 0 80 80" className="size-20" aria-hidden="true">
        <circle
          data-received-ring
          cx="40"
          cy="40"
          r="37"
          fill="none"
          stroke="#A17A2F"
          strokeWidth="1.5"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          transform="rotate(-90 40 40)"
        />
        <path
          data-received-check
          d="M26 41l10 10 18-21"
          fill="none"
          stroke="#A17A2F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
        />
      </svg>

      <div data-received-copy>
        <h3 className="mt-8 font-['Space_Grotesk'] text-3xl font-medium tracking-[-0.055em] md:text-4xl">
          Your enquiry has been received.
        </h3>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#77736C]">
          Thank you for reaching out. Your details have been received and
          we'll be in touch about the next steps.
        </p>
        <button
          type="button"
          onClick={onAgain}
          className="mt-9 border-b border-[#111111]/40 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-[#A17A2F] hover:text-[#A17A2F]"
        >
          Send another enquiry
        </button>
      </div>
    </div>
  );
}

export function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const mutation = useSubmitContactInquiry();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactInquiryInput>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues,
  });

  useContactPageAnimations(pageRef);

  const values = useWatch({ control });
  const selectedType = values.eventType ?? "General enquiry";

  const filled = trackedFields.filter(
    (field) => String(values[field] ?? "").trim().length > 0,
  ).length;
  const ratio = filled / trackedFields.length;
  const circumference = 2 * Math.PI * 38;

  const handlePathwaySelect = (type: ContactInquiryInput["eventType"]) => {
    setValue("eventType", type, { shouldDirty: true, shouldValidate: true });

    document.getElementById("booking-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const onSubmit = async (formValues: ContactInquiryInput) => {
    mutation.reset();

    try {
      await mutation.mutateAsync(formValues);
      reset(defaultValues);
    } catch {
      // The mutation state displays the submission error.
    }
  };

  return (
    <main
      ref={pageRef}
      className="overflow-x-clip bg-[#F5F2EB] text-[#111111]"
    >
      {/* HERO */}
      <section
        data-contact-hero
        className="relative overflow-hidden bg-[#111111] pb-20 pt-36 text-[#F5F2EB] md:pb-28 md:pt-48"
      >
        {/* Soft glow that follows the cursor (desktop with a mouse) */}
        <div
          data-contact-spotlight
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 hidden size-[640px] rounded-full bg-[radial-gradient(circle,rgba(214,168,75,0.16),transparent_62%)] opacity-0 md:block"
        />

        <Container size="wide">
          <div data-contact-hero-content>
            <p
              data-contact-index
              className="mb-14 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D6A84B]"
            >
              CONTACT
            </p>

            <div className="relative grid gap-14 lg:grid-cols-12 lg:items-end">
              <div className="relative z-10 lg:col-span-9">
                <h1 className="font-['Space_Grotesk'] text-[clamp(2.7rem,8vw,8.5rem)] font-medium leading-[0.94] tracking-[-0.085em]">
                  <span className="block overflow-hidden pb-[0.12em]">
                    <span className="block" data-contact-hero-line>
                      LET'S START
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.12em]">
                    <span className="block text-[#D6A84B]" data-contact-hero-line>
                      A BETTER
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.12em]">
                    <span
                      className="block whitespace-nowrap text-[0.86em]"
                      data-contact-hero-line
                    >
                      CONVERSATION.
                    </span>
                  </span>
                </h1>
              </div>

              <div
                className="relative z-10 lg:col-span-3 lg:pb-3"
                data-contact-hero-copy
              >
                <span className="mb-6 block h-px w-12 bg-[#D6A84B]" />
                <p className="max-w-sm text-base leading-relaxed text-white/65 md:text-lg">
                  Every meaningful collaboration begins somewhere. Tell us what
                  you're thinking, what you're building, or what you'd like to
                  make happen.
                </p>
                <a
                  href="#enquiries"
                  className="mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6A84B] transition-colors hover:text-white"
                >
                  Find your starting point
                  <ArrowDownRight size={16} />
                </a>
              </div>

              <div
                data-contact-orbit
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-0 hidden h-64 w-64 rounded-full border border-[#D6A84B]/20 lg:block"
              >
                <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6A84B]" />
                <div className="absolute inset-8 rounded-full border border-dashed border-white/15" />
                <div className="absolute inset-16 rounded-full border border-[#D6A84B]/20" />
              </div>
            </div>

            {/* What happens next */}
            <ol className="mt-20 grid gap-8 border-t border-white/15 pt-8 md:mt-28 md:grid-cols-3 md:gap-10">
              {steps.map((step) => (
                <li
                  key={step.number}
                  data-contact-step
                  className="flex items-baseline gap-5"
                >
                  <span className="font-['Space_Grotesk'] text-xl text-[#D6A84B]">
                    {step.number}
                  </span>
                  <span className="text-sm leading-relaxed text-white/60">
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ENQUIRY PATHWAYS */}
      <section id="enquiries" className="py-24 md:py-36">
        <Container size="wide">
          <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A17A2F]">
                FIRST, WHAT'S ON YOUR MIND?
              </p>
              <h2 className="max-w-3xl font-['Space_Grotesk'] text-5xl font-medium leading-[0.9] tracking-[-0.075em] md:text-7xl">
                Every great idea
                <br />
                has a starting point.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#77736C] md:col-span-5 md:ml-auto md:text-right">
              Choose the conversation that best describes what you have in
              mind. We'll take it from there.
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose an enquiry type"
            className="grid gap-px border border-[#111111]/15 bg-[#111111]/15 md:grid-cols-2 lg:grid-cols-4"
          >
            {pathways.map((pathway) => {
              const Icon = pathway.icon;
              const isSelected = selectedType === pathway.type;

              return (
                <button
                  key={pathway.number}
                  type="button"
                  data-contact-pathway
                  aria-pressed={isSelected}
                  onClick={() => handlePathwaySelect(pathway.type)}
                  className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden p-7 text-left transition-colors duration-500 md:min-h-[340px] ${
                    isSelected
                      ? "bg-[#111111] text-[#F5F2EB]"
                      : "bg-[#F5F2EB] hover:bg-[#EFEBE2]"
                  }`}
                >
                  {/* Gold glow that follows the cursor inside the card */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgba(214,168,75,0.22),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-center justify-between">
                    <span
                      className={`font-['Space_Grotesk'] text-xl ${
                        isSelected ? "text-[#D6A84B]" : "text-[#A17A2F]"
                      }`}
                    >
                      {pathway.number}
                    </span>
                    <Icon
                      size={21}
                      strokeWidth={1.4}
                      className={isSelected ? "text-[#D6A84B]" : "text-[#77736C]"}
                    />
                  </div>

                  <div className="relative">
                    <h3 className="font-['Space_Grotesk'] text-2xl font-medium leading-tight tracking-[-0.05em] md:text-3xl">
                      {pathway.title}
                    </h3>
                    <p
                      className={`mt-4 max-w-xs text-sm leading-relaxed ${
                        isSelected ? "text-white/55" : "text-[#77736C]"
                      }`}
                    >
                      {pathway.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? "border-[#D6A84B] bg-[#D6A84B] text-[#111111]"
                        : "border-[#111111]/20 text-[#111111] group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white"
                    }`}
                  >
                    {isSelected ? <Check size={17} /> : <ArrowUpRight size={18} />}
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* BOOKING FORM */}
      <section
        id="booking-form"
        className="scroll-mt-8 bg-[#EAE6DC] py-24 md:py-36"
      >
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div
              className="lg:sticky lg:top-32 lg:col-span-4 lg:h-fit"
              data-contact-form-intro
            >
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A17A2F]">
                THE DETAILS
              </p>

              <h2 className="font-['Space_Grotesk'] text-5xl font-medium leading-[0.9] tracking-[-0.075em] md:text-7xl">
                TELL US
                <br />
                WHAT YOU
                <br />
                <span className="text-[#A17A2F]">HAVE IN MIND.</span>
              </h2>

              <p className="mt-8 max-w-sm text-sm leading-relaxed text-[#77736C]">
                A little context helps us understand the opportunity and
                respond with the right next steps.
              </p>

              {/* Live summary: enquiry type and how much is filled in */}
              <div className="mt-12 flex items-center gap-6 border-t border-[#111111]/20 pt-8">
                <div className="relative size-[84px] shrink-0">
                  <svg
                    viewBox="0 0 84 84"
                    className="size-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="42"
                      cy="42"
                      r="38"
                      fill="none"
                      stroke="rgba(17,17,17,0.12)"
                      strokeWidth="2"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r="38"
                      fill="none"
                      stroke="#A17A2F"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference * (1 - ratio)}
                      className="transition-[stroke-dashoffset] duration-700 ease-out"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-['Space_Grotesk'] text-sm tabular-nums">
                    {Math.round(ratio * 100)}%
                  </span>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#77736C]">
                    YOUR ENQUIRY
                  </p>
                  <p className="mt-2 font-['Space_Grotesk'] text-xl font-medium">
                    {selectedType}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#77736C]">
                    {filled} of {trackedFields.length} details
                  </p>
                </div>
              </div>
            </div>

            <div
              data-contact-form-panel
              className="bg-[#F5F2EB] p-6 md:p-12 lg:col-span-8"
            >
              {mutation.isSuccess ? (
                <Received onAgain={() => mutation.reset()} />
              ) : (
                <>
                  <div className="mb-12 border-b border-[#111111]/15 pb-7">
                    <h3 className="font-['Space_Grotesk'] text-3xl font-medium tracking-[-0.055em] md:text-4xl">
                      Let's make it happen.
                    </h3>
                    <p className="mt-3 text-xs text-[#77736C]">
                      All fields are required.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    onChange={() => {
                      if (mutation.isError) mutation.reset();
                    }}
                    noValidate
                  >
                    <div className="grid gap-x-10 gap-y-9 md:grid-cols-2">
                      <Field id="contact-name" label="Full name" error={errors.name?.message}>
                        <input
                          id="contact-name"
                          autoComplete="name"
                          placeholder="Your name"
                          className={inputClass}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          {...register("name")}
                        />
                      </Field>

                      <Field id="contact-email" label="Email address" error={errors.email?.message}>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          className={inputClass}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          {...register("email")}
                        />
                      </Field>

                      <Field
                        id="contact-organisation"
                        label="Organisation"
                        error={errors.organisation?.message}
                      >
                        <input
                          id="contact-organisation"
                          autoComplete="organization"
                          placeholder="Company or organisation"
                          className={inputClass}
                          aria-invalid={Boolean(errors.organisation)}
                          aria-describedby={
                            errors.organisation ? "contact-organisation-error" : undefined
                          }
                          {...register("organisation")}
                        />
                      </Field>

                      <Field
                        id="contact-event-name"
                        label="Event / project name"
                        error={errors.eventName?.message}
                      >
                        <input
                          id="contact-event-name"
                          placeholder="What are you planning?"
                          className={inputClass}
                          aria-invalid={Boolean(errors.eventName)}
                          aria-describedby={
                            errors.eventName ? "contact-event-name-error" : undefined
                          }
                          {...register("eventName")}
                        />
                      </Field>

                      <Field id="contact-event-type" label="Enquiry type">
                        <select
                          id="contact-event-type"
                          className={inputClass}
                          {...register("eventType")}
                        >
                          <option value="Keynote speaking">Keynote speaking</option>
                          <option value="Corporate event">Corporate event</option>
                          <option value="Strategic partnership">Strategic partnership</option>
                          <option value="General enquiry">General enquiry</option>
                        </select>
                      </Field>

                      <Field
                        id="contact-event-date"
                        label="Event date"
                        error={errors.eventDate?.message}
                      >
                        <input
                          id="contact-event-date"
                          type="date"
                          className={inputClass}
                          aria-invalid={Boolean(errors.eventDate)}
                          aria-describedby={
                            errors.eventDate ? "contact-event-date-error" : undefined
                          }
                          {...register("eventDate")}
                        />
                      </Field>

                      <Field
                        id="contact-location"
                        label="Event location"
                        error={errors.location?.message}
                        className="md:col-span-2"
                      >
                        <input
                          id="contact-location"
                          placeholder="City, country or virtual"
                          className={inputClass}
                          aria-invalid={Boolean(errors.location)}
                          aria-describedby={errors.location ? "contact-location-error" : undefined}
                          {...register("location")}
                        />
                      </Field>

                      <Field
                        id="contact-message"
                        label="Tell us more"
                        error={errors.message?.message}
                        className="md:col-span-2"
                      >
                        <textarea
                          id="contact-message"
                          rows={5}
                          placeholder="Share the details, your expectations, and anything else we should know..."
                          className={`${inputClass} resize-y`}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "contact-message-error" : undefined}
                          {...register("message")}
                        />
                      </Field>
                    </div>

                    {mutation.isError && (
                      <p role="alert" className="mt-6 text-sm text-red-700">
                        Something went wrong while saving your enquiry. Please
                        try again.
                      </p>
                    )}

                    <div className="mt-12 flex flex-col gap-6 border-t border-[#111111]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-xs text-[10px] leading-relaxed text-[#77736C]">
                        By submitting, you're sharing your details for the
                        purpose of responding to this enquiry.
                      </p>

                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        data-button-tone="dark"
                        className="site-button !h-auto !min-h-[68px] !overflow-visible !py-5 inline-flex items-center gap-5 whitespace-nowrap rounded-full !px-10 text-base font-semibold leading-normal disabled:cursor-not-allowed disabled:opacity-60 sm:!min-h-[76px] sm:!px-12 sm:text-lg"
                      >
                        <span className="site-button__content relative inline-flex shrink-0 items-center gap-4 whitespace-nowrap leading-normal">
                          {mutation.isPending ? "Sending enquiry..." : "Send enquiry"}
                          <ArrowUpRight
                            size={21}
                            aria-hidden="true"
                            data-button-arrow="up"
                          />
                        </span>
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* CLOSING */}
      <section className="relative overflow-hidden bg-[#D6A84B] py-24 md:py-32">
        <Container size="wide">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#111111]/60">
                THE NEXT MOVE STARTS HERE
              </p>

              <h2 className="font-['Space_Grotesk'] text-5xl font-medium leading-[0.86] tracking-[-0.08em] md:text-[7rem]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-contact-cta-line className="block">
                    THINK BIGGER.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-contact-cta-line className="block">
                    START HERE.
                  </span>
                </span>
              </h2>
            </div>

            <div data-contact-magnet-zone className="-m-6 w-fit p-6 md:col-span-4 md:justify-self-end">
              <div data-contact-magnet className="w-fit">
                <a
                  href="#booking-form"
                  data-button-tone="dark"
                  className="site-button !h-auto !min-h-[68px] !overflow-visible !py-5 inline-flex items-center gap-5 whitespace-nowrap rounded-full !px-10 text-base font-semibold leading-normal sm:!min-h-[76px] sm:!px-12 sm:text-lg"
                >
                  <span className="site-button__content relative inline-flex shrink-0 items-center gap-4 whitespace-nowrap leading-normal">
                    Begin your enquiry
                    <ArrowUpRight
                      size={21}
                      aria-hidden="true"
                      data-button-arrow="up"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
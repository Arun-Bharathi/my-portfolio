"use client";

import { useActionState, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import profilePhoto from "@/assets/profile.png";
import { PROFILE, SOCIALS } from "@/data/portfolio";
import Icon, { type IconName } from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section from "./Section";
import { sendContactMessage, type ContactField, type ContactState } from "@/app/actions/contact";

const INITIAL_STATE: ContactState = { status: "idle" };

const CONTACT_METHODS: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  copy?: boolean;
}[] = [
  {
    icon: "mail",
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    copy: true,
  },
  {
    icon: "phone",
    label: "Phone",
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone.replace(/\s/g, "")}`,
    copy: true,
  },
  { icon: "pin", label: "Location", value: PROFILE.location },
];

const REASONS: { label: string; icon: IconName }[] = [
  { label: "Job opportunity", icon: "briefcase" },
  { label: "Freelance project", icon: "code" },
  { label: "Collaboration", icon: "users" },
  { label: "Just saying hi", icon: "send" },
];
const MESSAGE_MAX = 1000;

// Filled inputs that turn white on focus. Red/green borders only appear after the
// visitor has interacted with a field (:user-invalid / :user-valid).
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 pl-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/15 user-invalid:border-red-400 user-invalid:focus:ring-red-500/15 user-valid:border-emerald-400 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:hover:border-slate-600 dark:focus:bg-slate-900";

/* ---------- Small pieces ---------- */

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 transition ${
        copied
          ? "bg-emerald-50 text-emerald-600 ring-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-800"
          : "bg-slate-50 text-slate-500 ring-slate-200 hover:bg-blue-600 hover:text-white hover:ring-blue-600 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700 dark:hover:bg-blue-600 dark:hover:text-white"
      }`}
    >
      <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-emerald-500 px-2 py-1 font-sans text-xs font-semibold whitespace-nowrap text-white"
          >
            Copied!
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied` : ""}
      </span>
    </button>
  );
}

/** Current time in Chennai; rendered only on the client so it never mismatches the server HTML. */
function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    format();
    const id = setInterval(format, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      title="My local time in Chennai"
      className="inline-flex items-center gap-1.5 whitespace-nowrap"
    >
      <Icon name="clock" className="h-3.5 w-3.5" />
      {time ? `${time} IST` : "IST"}
    </span>
  );
}

function Field({
  id,
  label,
  icon,
  hint,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  icon: IconName;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`group/field ${className}`}>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          {label}
        </label>
        {hint}
      </div>
      <div className="relative">
        <Icon
          name={icon}
          className="pointer-events-none absolute top-3.5 left-3.5 h-4.5 w-4.5 text-slate-400 transition group-focus-within/field:text-blue-600 dark:text-slate-500 dark:group-focus-within/field:text-blue-400"
        />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Section ---------- */

export default function Contact() {
  // Fields are controlled so they keep their values if the server reports an error
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // Sends the form to the server action, which emails it via Resend
  const [state, formAction, pending] = useActionState(sendContactMessage, INITIAL_STATE);
  // "Write another message" hides this particular success result
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const sent = state.status === "success" && state !== dismissed;
  const errors: NonNullable<ContactState["fieldErrors"]> =
    state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errorProps = (field: ContactField) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  const reset = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setDismissed(state);
  };

  return (
    <Section id="contact">
      <Stagger stagger={0.15} className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
        {/* Info panel: profile photo on top, contact details below */}
        <StaggerItem className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-800">
          {/* Photo */}
          <div className="relative h-72 shrink-0 overflow-hidden">
            <Image
              src={profilePhoto}
              alt={`Portrait of ${PROFILE.fullName}`}
              placeholder="blur"
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover object-[50%_22%] transition duration-700 hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/30 to-transparent"
            />

            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur">
              <Icon name="mail" className="h-3.5 w-3.5" />
              Get In Touch
            </span>
            <span className="absolute top-4 right-4 inline-flex rounded-full bg-slate-950/50 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur">
              <LocalTime />
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <h2 className="text-2xl font-extrabold tracking-tight">
                {PROFILE.fullName}
              </h2>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-blue-100">
                <Icon name="code" className="h-4 w-4" />
                Software Developer
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Have a project in mind, an exciting opportunity, or simply want to
              connect? I&apos;d love to hear from you, and I&apos;ll get back to
              you as soon as possible.
            </p>

            <ul className="mt-5 divide-y divide-slate-100 dark:divide-slate-700">
              {CONTACT_METHODS.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {c.label}
                    </p>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="block truncate text-sm font-semibold text-slate-900 transition hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {c.value}
                      </p>
                    )}
                  </div>
                  {c.copy && <CopyButton text={c.value} label={c.label} />}
                </li>
              ))}
            </ul>

            <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600"
                >
                  <Icon name={s.icon} className="h-4.5 w-4.5" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </StaggerItem>

        {/* Form card */}
        <StaggerItem className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-800">
          {/* Header strip */}
          <div className="flex items-center gap-4 border-b border-slate-100 bg-linear-to-r from-blue-50 via-cyan-50/60 to-transparent px-6 py-5 dark:border-slate-700 dark:from-blue-950/40 dark:via-cyan-950/20">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/30">
              <Icon name="send" className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Send me a message
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                It lands straight in my inbox, and I&apos;ll reply by email.
              </p>
            </div>
          </div>

          <div className="flex-1 p-6">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex h-full min-h-80 flex-col items-center justify-center rounded-xl bg-emerald-50/60 p-8 text-center dark:bg-emerald-950/20"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                      delay: 0.1,
                    }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                  >
                    <Icon name="circleCheck" className="h-9 w-9" />
                  </motion.span>
                  <h4 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                    Message sent!
                  </h4>
                  <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-300">
                    Thanks for reaching out
                    {name ? `, ${name.split(" ")[0]}` : ""}. I&apos;ll get back to you at{" "}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {email || "your email"}
                    </span>{" "}
                    as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Icon name="send" className="h-4 w-4" />
                    Write another message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Quick reasons fill in the subject */}
                  <p className="mb-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    What&apos;s it about?
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {REASONS.map((r) => {
                      const selected = subject === r.label;
                      return (
                        <button
                          key={r.label}
                          type="button"
                          onClick={() => setSubject(r.label)}
                          aria-pressed={selected}
                          className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                            selected
                              ? "border-transparent bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-700"
                          }`}
                        >
                          <Icon name={r.icon} className="h-5 w-5" />
                          {r.label}
                        </button>
                      );
                    })}
                  </div>

                  <form
                    action={formAction}
                    aria-busy={pending}
                    className="mt-6 grid gap-4 sm:grid-cols-2"
                  >
                    {/* Honeypot: hidden from people, bots fill it in and get silently ignored.
                        The name is meaningless on purpose so browser autofill leaves it empty. */}
                    <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                      <label htmlFor="hp_x7q2">Leave this field empty</label>
                      <input id="hp_x7q2" name="hp_x7q2" type="text" tabIndex={-1} autoComplete="off" />
                    </div>

                    <Field id="name" label="Your Name" icon="user" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        {...errorProps("name")}
                        className={inputClass}
                      />
                    </Field>
                    <Field id="email" label="Your Email" icon="mail" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={200}
                        autoComplete="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        {...errorProps("email")}
                        className={inputClass}
                      />
                    </Field>
                    <Field
                      id="subject"
                      label="Subject"
                      icon="briefcase"
                      error={errors.subject}
                      className="sm:col-span-2"
                    >
                      <input
                        id="subject"
                        name="subject"
                        maxLength={150}
                        {...errorProps("subject")}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Pick a topic above or type your own"
                        className={inputClass}
                      />
                    </Field>
                    <Field
                      id="message"
                      label="Your Message"
                      icon="send"
                      error={errors.message}
                      className="sm:col-span-2"
                      hint={
                        <span
                          className={`text-xs tabular-nums ${
                            message.length > MESSAGE_MAX * 0.9
                              ? "text-amber-600"
                              : "text-slate-400"
                          }`}
                        >
                          {message.length}/{MESSAGE_MAX}
                        </span>
                      }
                    >
                      <textarea
                        id="message"
                        name="message"
                        required
                        minLength={10}
                        maxLength={MESSAGE_MAX}
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        {...errorProps("message")}
                        onKeyDown={(e) => {
                          // Ctrl/Cmd + Enter sends the form
                          if (e.key === "Enter" && (e.ctrlKey || e.metaKey))
                            e.currentTarget.form?.requestSubmit();
                        }}
                        placeholder="Tell me a little about what you have in mind…"
                        className={`${inputClass} resize-none`}
                      />
                    </Field>

                    {/* Server error (validation or sending) */}
                    {state.status === "error" && !pending && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200"
                      >
                        <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0" />
                        <p>
                          {state.message}{" "}
                          {!state.fieldErrors && (
                            <>
                              You can also email me at{" "}
                              <a href={`mailto:${PROFILE.email}`} className="font-semibold underline">
                                {PROFILE.email}
                              </a>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    )}

                    {/* Submit row */}
                    <div className="flex flex-col-reverse gap-4 border-t border-slate-100 pt-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700">
                      <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Icon
                          name="shield"
                          className="h-4 w-4 shrink-0 text-emerald-500"
                        />
                        Your details are only used to reply to you.
                      </p>
                      <div className="flex items-center gap-3">
                        <button
                          type="submit"
                          disabled={pending}
                          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 disabled:cursor-wait disabled:opacity-75 disabled:hover:translate-y-0 sm:flex-none"
                        >
                          {pending ? (
                            <>
                              Sending…
                              <Icon name="loader" className="h-4 w-4 animate-spin" />
                            </>
                          ) : (
                            <>
                              Send Message
                              <Icon
                                name="send"
                                className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </StaggerItem>
      </Stagger>
    </Section>
  );
}

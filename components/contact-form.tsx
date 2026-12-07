"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import {
  budgetOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/site";

type FormValues = {
  name: string;
  email: string;
  organisation: string;
  service: string;
  budget: string;
  timeline: string;
  brief: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  organisation: "",
  service: "",
  budget: "",
  timeline: "",
  brief: "",
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please add your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please add an email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "That email address does not look quite right.";
  }

  if (!values.brief.trim()) {
    errors.brief = "Tell us a little about the project.";
  } else if (values.brief.trim().length < 20) {
    errors.brief = "A sentence or two gives us enough to start with.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [serverMessage, setServerMessage] = useState("");

  const update =
    (field: keyof FormValues) =>
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));

      if (errors[field]) {
        setErrors((current) => {
          const next = { ...current };
          delete next[field];
          return next;
        });
      }
    };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setServerMessage(
        "The brief could not be sent just now. Please try again, or email hello@blackwellstudios.com directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon" aria-hidden="true">
          <Check />
        </span>
        <p className="eyebrow">Brief received</p>
        <h3>Thank you, {values.name.split(" ")[0] || "friend"}.</h3>
        <p>
          Your brief is with the studio. We read every enquiry and will come back
          to you within two working days.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setStatus("idle");
          }}
        >
          Send another brief
          <ArrowUpRight className="icon" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "sending"}
    >
      <div className="contact-form__head">
        <span className="eyebrow">Project brief</span>
        <span className="mono-label">01 — 04</span>
      </div>

      {status === "error" && serverMessage ? (
        <p className="form-alert" role="alert">
          {serverMessage}
        </p>
      ) : null}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your name"
          />
          {errors.name ? (
            <span className="field__error" id="name-error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@organisation.com"
          />
          {errors.email ? (
            <span className="field__error" id="email-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="organisation">Organisation / brand</label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            value={values.organisation}
            onChange={update("organisation")}
            placeholder="Optional"
          />
        </div>

        <div className="field">
          <label htmlFor="service">What do you need?</label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={update("service")}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="budget">Budget range</label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={update("budget")}
          >
            <option value="">Select a range</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="timeline">Timeline</label>
          <select
            id="timeline"
            name="timeline"
            value={values.timeline}
            onChange={update("timeline")}
          >
            <option value="">Select a timeline</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--full">
          <label htmlFor="brief">Tell us about the project *</label>
          <textarea
            id="brief"
            name="brief"
            rows={6}
            value={values.brief}
            onChange={update("brief")}
            aria-invalid={Boolean(errors.brief)}
            aria-describedby={errors.brief ? "brief-error" : "brief-hint"}
            placeholder="The story, the audience, locations, deliverables, timeline — anything useful."
          />
          {errors.brief ? (
            <span className="field__error" id="brief-error">
              {errors.brief}
            </span>
          ) : (
            <span className="field__hint" id="brief-hint">
              The more context you can share, the better the first conversation.
            </span>
          )}
        </div>

        <div className="field field--honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={update("website")}
          />
        </div>
      </div>

      <div className="contact-form__foot">
        <button
          type="submit"
          className="btn btn--lime btn--lg"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              Sending
              <LoaderCircle className="icon spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send project brief
              <ArrowUpRight className="icon" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="contact-form__note">
          We reply within two working days. Your details stay with the studio.
        </p>
      </div>
    </form>
  );
}

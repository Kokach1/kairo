"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, Check, Phone } from "lucide-react";
import { SITE_CONFIG, hasPhoneConfig } from "@/config/site";
import {
  BUDGET_BANDS,
  DESTINATION_OPTIONS,
  TRAVEL_PERIOD_OPTIONS,
} from "@/content/data";
import {
  CheckboxField,
  DateField,
  PhoneField,
  SelectField,
  TextField,
  TextareaField,
} from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";
import { submitEnquiry } from "@/lib/enquiryService";
import { trackEnquiryConversion, trackEnquiryStarted } from "@/lib/analytics";

const STORAGE_KEY = "kairo_plan_wizard_v1";
const ADULTS_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];
const CHILDREN_OPTIONS = ["0", "1", "2", "3", "4", "5", "6", "7+"];

interface WizardState {
  destinations: string[];
  arrivalDate: string;
  travelPeriod: string;
  adults: string;
  children: string;
  budget: string;
  message: string;
  name: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  consent: boolean;
  honeypot: string;
}

const INITIAL_STATE: WizardState = {
  destinations: [],
  arrivalDate: "",
  travelPeriod: "",
  adults: "",
  children: "",
  budget: "",
  message: "",
  name: "",
  countryCode: "+91",
  phoneNumber: "",
  email: "",
  consent: false,
  honeypot: "",
};

type WizardErrors = Partial<Record<keyof WizardState, string>>;

export function EnquiryWizard() {
  const [stage, setStage] = useState<1 | 2>(1);
  const [data, setData] = useState<WizardState>(INITIAL_STATE);
  const [errors, setErrors] = useState<WizardErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const confirmRef = useRef<HTMLHeadingElement | null>(null);
  const firstDestRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);
  const startedRef = useRef(false);

  // Restore saved state so a refresh during stage 2 does not lose stage 1
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<WizardState> & { stage?: 1 | 2 };
        setData((prev) => ({ ...prev, ...parsed }));
        if (parsed.stage === 2) setStage(2);
      }
    } catch {
      // ignore storage failures
    }
  }, []);

  useEffect(() => {
    if (submittedRef) return;
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...data, stage })
      );
    } catch {
      // ignore
    }
  }, [data, stage, submittedRef]);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEnquiryStarted("wizard");
    }
  };

  const toggleDestination = (dest: string) => {
    setData((prev) => {
      if (dest === "Not sure yet") {
        const has = prev.destinations.includes("Not sure yet");
        return { ...prev, destinations: has ? [] : ["Not sure yet"] };
      }
      const withoutUnsure = prev.destinations.filter((d) => d !== "Not sure yet");
      const exists = withoutUnsure.includes(dest);
      return {
        ...prev,
        destinations: exists
          ? withoutUnsure.filter((d) => d !== dest)
          : [...withoutUnsure, dest],
      };
    });
    setErrors((e) => ({ ...e, destinations: undefined }));
  };

  const validateStage1 = (): WizardErrors => {
    const next: WizardErrors = {};
    if (data.destinations.length === 0) {
      next.destinations = "Please choose at least one destination option.";
    }
    return next;
  };

  const validateStage2 = (): WizardErrors => {
    const next: WizardErrors = {};
    if (data.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digits = data.phoneNumber.replace(/\D/g, "");
    if (digits.length < 6) {
      next.phoneNumber =
        "Please enter a valid phone number so Ashkar can call you back.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.consent) {
      next.consent = "Please confirm you agree to our privacy policy.";
    }
    return next;
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateStage1();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      firstDestRef.current?.focus();
      return;
    }

    setStage(2);
    window.requestAnimationFrame(() => {
      shellRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
      headingRef.current?.focus();
    });
  };

  const handleBack = () => {
    setErrors({});
    setServerError("");
    setStage(1);
    window.requestAnimationFrame(() => {
      shellRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
      headingRef.current?.focus();
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const errs = validateStage2();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      if (errs.name) nameRef.current?.focus();
      else if (errs.phoneNumber) phoneRef.current?.focus();
      else if (errs.email) emailRef.current?.focus();
      else if (errs.consent) consentRef.current?.focus();
      return;
    }

    const destValue: "Kerala" | "Tamil Nadu" | "Not sure yet" =
      data.destinations.includes("Kerala") && !data.destinations.includes("Tamil Nadu")
        ? "Kerala"
        : data.destinations.includes("Tamil Nadu") &&
            !data.destinations.includes("Kerala")
          ? "Tamil Nadu"
          : "Not sure yet";

    const multiDestNote =
      data.destinations.length > 1
        ? `Destinations selected: ${data.destinations.join(", ")}. `
        : "";

    setSubmitting(true);
    const res = await submitEnquiry({
      name: data.name,
      phone: `${data.countryCode} ${data.phoneNumber.trim()}`,
      email: data.email,
      destination: destValue,
      travel_dates: data.arrivalDate,
      travel_period: data.travelPeriod,
      adults: data.adults,
      children: data.children,
      budget: data.budget,
      message: `${multiDestNote}${data.message}`.trim(),
      form_name: "wizard",
      honeypot: data.honeypot,
    });
    setSubmitting(false);

    if (!res.ok) {
      setServerError(
        res.error ||
          "We could not submit your enquiry right now. Please try again."
      );
      return;
    }

    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }

    trackEnquiryConversion("wizard");
    setSubmittedRef(res.referenceId || "RECEIVED");
    window.requestAnimationFrame(() => {
      confirmRef.current?.focus();
    });
  };

  if (submittedRef) {
    return (
      <div className="k-wizard-shell">
        <div className="k-form-confirmation" role="status">
          <span className="k-form-confirmation__icon" aria-hidden="true">
            <Check size={24} strokeWidth={2.2} />
          </span>
          <h2
            ref={confirmRef}
            tabIndex={-1}
            className="k-h3 k-form-confirmation__heading"
          >
            Your trip enquiry has been sent
          </h2>
          <p className="k-body k-form-confirmation__body">
            Thank you, {data.name}. {SITE_CONFIG.approverName} will call you on{" "}
            <strong>
              {data.countryCode} {data.phoneNumber}
            </strong>
            . {SITE_CONFIG.replyPromise}
          </p>
          {submittedRef !== "RECEIVED" ? (
            <p className="k-caption mt-2">Reference: {submittedRef}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="/" variant="primary" size="md">
              Back to home
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => {
                setData(INITIAL_STATE);
                setStage(1);
                setSubmittedRef(null);
              }}
            >
              Start another enquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={shellRef} className="k-wizard-shell" onFocus={markStarted}>
      {/* Live Heading Block */}
      <div aria-live="polite" className="k-wizard__header">
        <p className="k-eyebrow">Plan your trip</p>
        <h1 ref={headingRef} tabIndex={-1} className="k-display-l mt-3">
          {stage === 1 ? "Your trip" : "Your details"}
        </h1>
        <p className="k-lead mt-4">
          {stage === 1
            ? "Share where and when you would like to travel."
            : `${SITE_CONFIG.replyPromise} No payment online.`}
        </p>
      </div>

      {/* Two-item Step Indicator (progress display only) */}
      <ol className="k-wizard__steps" aria-label="Enquiry progress">
        <li
          className={`k-wizard__step ${
            stage === 1 ? "is-active" : "is-complete"
          }`}
        >
          <span className="k-wizard__step-num" aria-hidden="true">
            {stage === 2 ? <Check size={14} strokeWidth={2.5} /> : "1"}
          </span>
          <span>Your trip</span>
        </li>
        <li className="k-wizard__step-line" aria-hidden="true" />
        <li className={`k-wizard__step ${stage === 2 ? "is-active" : ""}`}>
          <span className="k-wizard__step-num" aria-hidden="true">
            2
          </span>
          <span>Your details</span>
        </li>
      </ol>

      {stage === 1 ? (
        <form onSubmit={handleProceed} className="k-wizard__form" noValidate>
          {/* Destination multi-select pills */}
          <fieldset className="k-wizard__fieldset">
            <legend className="k-field__label">
              Destination <span aria-hidden="true">*</span>
            </legend>
            <div className="k-pill-grid">
              {DESTINATION_OPTIONS.map((dest, idx) => {
                const selected = data.destinations.includes(dest);
                return (
                  <label
                    key={dest}
                    className={`k-radio-pill ${selected ? "is-selected" : ""}`}
                  >
                    <input
                      ref={idx === 0 ? firstDestRef : undefined}
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleDestination(dest)}
                      className="sr-only"
                    />
                    {selected ? (
                      <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                    ) : null}
                    <span>{dest}</span>
                  </label>
                );
              })}
            </div>
            <div aria-live="polite" className="k-field__error-region">
              {errors.destinations ? (
                <p className="k-field__error">
                  <AlertCircle size={12} aria-hidden="true" />
                  <span>{errors.destinations}</span>
                </p>
              ) : null}
            </div>
          </fieldset>

          <div className="k-enquiry-form__pair">
            <DateField
              label="Arrival date"
              value={data.arrivalDate}
              onChange={(arrivalDate) =>
                setData((d) => ({ ...d, arrivalDate }))
              }
              hint="Optional if you are still deciding."
            />

            <SelectField
              label="Travel period"
              options={TRAVEL_PERIOD_OPTIONS}
              emptyOptionLabel="Select flexibility"
              value={data.travelPeriod}
              onChange={(e) =>
                setData((d) => ({ ...d, travelPeriod: e.target.value }))
              }
            />
          </div>

          <div className="k-enquiry-form__pair">
            <SelectField
              label="Adults"
              options={ADULTS_OPTIONS}
              emptyOptionLabel="Select"
              value={data.adults}
              onChange={(e) =>
                setData((d) => ({ ...d, adults: e.target.value }))
              }
            />

            <SelectField
              label="Children"
              options={CHILDREN_OPTIONS}
              emptyOptionLabel="Select"
              value={data.children}
              onChange={(e) =>
                setData((d) => ({ ...d, children: e.target.value }))
              }
            />
          </div>

          {BUDGET_BANDS.length > 0 ? (
            <SelectField
              label="Budget"
              options={BUDGET_BANDS}
              emptyOptionLabel="Select a range"
              value={data.budget}
              onChange={(e) =>
                setData((d) => ({ ...d, budget: e.target.value }))
              }
              hint="Approximate total budget in rupees."
            />
          ) : null}

          <TextareaField
            label="Anything else"
            placeholder="Share pickup location in Trivandrum, number of days, or places you want to cover."
            value={data.message}
            onChange={(e) =>
              setData((d) => ({ ...d, message: e.target.value }))
            }
          />

          <div className="k-wizard__actions k-wizard__actions--end">
            <Button type="submit" variant="primary" size="md" trailingArrow>
              Proceed to next step
            </Button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="k-wizard__form" noValidate>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="wizard-website">Leave blank</label>
            <input
              id="wizard-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={data.honeypot}
              onChange={(e) =>
                setData((d) => ({ ...d, honeypot: e.target.value }))
              }
            />
          </div>

          <TextField
            ref={nameRef}
            label="Full name"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={data.name}
            onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))}
            error={errors.name}
          />

          <PhoneField
            ref={phoneRef}
            label="Phone number"
            required
            countryCode={data.countryCode}
            onCountryCodeChange={(countryCode) =>
              setData((d) => ({ ...d, countryCode }))
            }
            phoneNumber={data.phoneNumber}
            onPhoneNumberChange={(phoneNumber) =>
              setData((d) => ({ ...d, phoneNumber }))
            }
            error={errors.phoneNumber}
          />

          <TextField
            ref={emailRef}
            label="Email address"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="name@example.com"
            value={data.email}
            onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))}
            error={errors.email}
          />

          <CheckboxField
            ref={consentRef}
            checked={data.consent}
            onChange={(consent) => {
              setData((d) => ({ ...d, consent }));
              if (consent && errors.consent) {
                setErrors((prev) => ({ ...prev, consent: undefined }));
              }
            }}
            required
            error={errors.consent}
          >
            I agree that {SITE_CONFIG.brandShown} may store these details to reply to
            my enquiry, as explained in the{" "}
            <Link href="/privacy" className="k-inline-link">
              privacy policy
            </Link>
            .
          </CheckboxField>

          {serverError ? (
            <div className="k-form-banner" role="alert">
              <AlertCircle size={18} aria-hidden="true" className="k-form-banner__icon" />
              <div>
                <p>{serverError}</p>
                {hasPhoneConfig() ? (
                  <p className="mt-1">
                    Call directly:{" "}
                    <a href={`tel:${SITE_CONFIG.phoneTel}`} className="k-inline-link">
                      <Phone size={14} className="inline mr-1" aria-hidden="true" />
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="k-wizard__actions k-wizard__actions--between">
            <Button type="button" variant="secondary" size="md" onClick={handleBack}>
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={submitting}
              loadingLabel="Sending"
            >
              Send enquiry
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, Check, Phone } from "lucide-react";
import { SITE_CONFIG, hasPhoneConfig } from "@/config/site";
import { BUDGET_BANDS, DESTINATION_OPTIONS } from "@/content/data";
import {
  CheckboxField,
  DateField,
  PhoneField,
  SelectField,
  TextField,
  TextareaField,
} from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";
import { EnquiryFormName, submitEnquiry } from "@/lib/enquiryService";
import { trackEnquiryConversion, trackEnquiryStarted } from "@/lib/analytics";

interface EnquiryFormProps {
  formName?: EnquiryFormName;
  defaultDestination?: "Kerala" | "Tamil Nadu" | "Not sure yet" | "";
  tripSlug?: string;
  compact?: boolean;
}

interface FormValues {
  name: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  destination: "Kerala" | "Tamil Nadu" | "Not sure yet" | "";
  travelDate: string;
  adults: string;
  children: string;
  budget: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const ADULTS_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];
const CHILDREN_OPTIONS = ["0", "1", "2", "3", "4", "5", "6", "7+"];

export function EnquiryForm({
  formName = "single-step",
  defaultDestination = "",
  tripSlug,
  compact = false,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    countryCode: "+91",
    phoneNumber: "",
    email: "",
    destination: defaultDestination,
    travelDate: "",
    adults: "",
    children: "",
    budget: "",
    message: "",
    consent: false,
    honeypot: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const startedTrackedRef = useRef(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const destRef = useRef<HTMLSelectElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);
  const confirmHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const markStarted = () => {
    if (!startedTrackedRef.current) {
      startedTrackedRef.current = true;
      trackEnquiryStarted(formName);
    }
  };

  const validateField = (
    field: keyof FormValues,
    val: FormValues
  ): string | undefined => {
    switch (field) {
      case "name":
        return val.name.trim().length < 2
          ? "Please enter your full name."
          : undefined;
      case "phoneNumber": {
        const digits = val.phoneNumber.replace(/\D/g, "");
        return digits.length < 6
          ? "Please enter a valid phone number so Ashkar can call you back."
          : undefined;
      }
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.email.trim())
          ? "Please enter a valid email address."
          : undefined;
      case "destination":
        return !val.destination ? "Please choose a destination." : undefined;
      case "consent":
        return !val.consent
          ? "Please confirm you agree to our privacy policy."
          : undefined;
      default:
        return undefined;
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    const err = validateField(field, values);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const requiredFields: (keyof FormValues)[] = [
      "name",
      "phoneNumber",
      "email",
      "destination",
      "consent",
    ];
    const nextErrors: FormErrors = {};
    for (const f of requiredFields) {
      const err = validateField(f, values);
      if (err) nextErrors[f] = err;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phoneNumber) phoneRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.destination) destRef.current?.focus();
      else if (nextErrors.consent) consentRef.current?.focus();
      return;
    }

    setSubmitting(true);
    const res = await submitEnquiry({
      name: values.name,
      phone: `${values.countryCode} ${values.phoneNumber.trim()}`,
      email: values.email,
      destination:
        (values.destination as "Kerala" | "Tamil Nadu" | "Not sure yet") ||
        "Not sure yet",
      travel_dates: values.travelDate,
      adults: values.adults,
      children: values.children,
      budget: values.budget,
      message: values.message,
      form_name: formName,
      trip_slug: tripSlug,
      honeypot: values.honeypot,
    });
    setSubmitting(false);

    if (!res.ok) {
      setServerError(
        res.error ||
          "We could not submit your enquiry right now. Please try again."
      );
      return;
    }

    trackEnquiryConversion(formName);
    setSubmittedRef(res.referenceId || "RECEIVED");
    window.requestAnimationFrame(() => {
      confirmHeadingRef.current?.focus();
    });
  };

  if (submittedRef) {
    return (
      <div className="k-form-confirmation" role="status">
        <span className="k-form-confirmation__icon" aria-hidden="true">
          <Check size={24} strokeWidth={2.2} />
        </span>
        <h3
          ref={confirmHeadingRef}
          tabIndex={-1}
          className="k-h3 k-form-confirmation__heading"
        >
          Enquiry received
        </h3>
        <p className="k-body k-form-confirmation__body">
          Your enquiry has reached {SITE_CONFIG.brandShown}.{" "}
          {SITE_CONFIG.approverName} will call you on{" "}
          <strong>
            {values.countryCode} {values.phoneNumber}
          </strong>
          . {SITE_CONFIG.replyPromise}
        </p>
        {submittedRef !== "RECEIVED" ? (
          <p className="k-caption mt-2">Reference: {submittedRef}</p>
        ) : null}
        <div className="mt-6">
          <Button
            type="button"
            variant="text"
            onClick={() => {
              setSubmittedRef(null);
              setErrors({});
              setServerError("");
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={markStarted}
      className={`k-enquiry-form ${compact ? "k-enquiry-form--compact" : ""}`}
      noValidate
    >
      {/* Anti-bot honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website-${formName}`}>Leave this empty</label>
        <input
          id={`website-${formName}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(e) => setValues((v) => ({ ...v, honeypot: e.target.value }))}
        />
      </div>

      <div className="k-enquiry-form__fields">
        <TextField
          ref={nameRef}
          label="Full name"
          required
          autoComplete="name"
          placeholder="Your full name"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          onBlur={() => handleBlur("name")}
          error={errors.name}
        />

        <PhoneField
          ref={phoneRef}
          label="Phone number"
          required
          countryCode={values.countryCode}
          onCountryCodeChange={(countryCode) =>
            setValues((v) => ({ ...v, countryCode }))
          }
          phoneNumber={values.phoneNumber}
          onPhoneNumberChange={(phoneNumber) =>
            setValues((v) => ({ ...v, phoneNumber }))
          }
          onBlur={() => handleBlur("phoneNumber")}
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
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          onBlur={() => handleBlur("email")}
          error={errors.email}
        />

        <SelectField
          ref={destRef}
          label="Destination"
          required
          options={DESTINATION_OPTIONS}
          emptyOptionLabel="Select destination"
          value={values.destination}
          onChange={(e) =>
            setValues((v) => ({
              ...v,
              destination: e.target.value as FormValues["destination"],
            }))
          }
          onBlur={() => handleBlur("destination")}
          error={errors.destination}
        />

        <DateField
          label="Travel date"
          value={values.travelDate}
          onChange={(travelDate) => setValues((v) => ({ ...v, travelDate }))}
          hint="Leave blank if your dates are open."
        />

        <div className="k-enquiry-form__pair">
          <SelectField
            label="Adults"
            options={ADULTS_OPTIONS}
            emptyOptionLabel="Select"
            value={values.adults}
            onChange={(e) => setValues((v) => ({ ...v, adults: e.target.value }))}
          />

          <SelectField
            label="Children"
            options={CHILDREN_OPTIONS}
            emptyOptionLabel="Select"
            value={values.children}
            onChange={(e) =>
              setValues((v) => ({ ...v, children: e.target.value }))
            }
          />
        </div>

        {BUDGET_BANDS.length > 0 ? (
          <SelectField
            label="Estimated budget"
            options={BUDGET_BANDS}
            emptyOptionLabel="Select a range"
            value={values.budget}
            onChange={(e) => setValues((v) => ({ ...v, budget: e.target.value }))}
            hint="Approximate total budget in rupees."
          />
        ) : null}

        <TextareaField
          label="Anything else"
          placeholder="For example: airport pickup in Trivandrum, 4 adults, 3 days across Munnar."
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
        />

        <CheckboxField
          ref={consentRef}
          checked={values.consent}
          onChange={(consent) => {
            setValues((v) => ({ ...v, consent }));
            if (consent && errors.consent) {
              setErrors((prev) => ({ ...prev, consent: undefined }));
            }
          }}
          onBlur={() => handleBlur("consent")}
          required
          error={errors.consent}
        >
          I agree that {SITE_CONFIG.brandShown} may store these details to reply to my
          enquiry, as explained in the{" "}
          <Link href="/privacy" className="k-inline-link">
            privacy policy
          </Link>
          .
        </CheckboxField>
      </div>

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

      <div className="k-enquiry-form__actions">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={submitting}
          loadingLabel="Sending"
          className="w-full"
        >
          Send enquiry
        </Button>
      </div>
    </form>
  );
}

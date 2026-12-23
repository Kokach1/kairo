import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb } from "./firebase";

export type EnquiryFormName = "single-step" | "wizard" | "trip-enquiry";

export type EnquiryDestinationOption =
  | "Kerala"
  | "Tamil Nadu"
  | "Karnataka"
  | "Andhra Pradesh"
  | "Telangana"
  | "Puducherry"
  | "South India"
  | "Not sure yet";

export interface EnquirySubmissionInput {
  name: string;
  phone: string;
  email: string;
  destination: EnquiryDestinationOption;
  travel_dates?: string;
  travel_period?: string;
  adults?: string;
  children?: string;
  budget?: string;
  message?: string;
  form_name: EnquiryFormName;
  trip_slug?: string;
  honeypot?: string;
}

export interface EnquirySubmissionResult {
  ok: boolean;
  referenceId?: string;
  error?: string;
}

const ALLOWED_DESTINATIONS = new Set([
  "Kerala",
  "Tamil Nadu",
  "Karnataka",
  "Andhra Pradesh",
  "Telangana",
  "Puducherry",
  "South India",
  "Not sure yet",
]);
const ALLOWED_FORMS = new Set(["single-step", "wizard", "trip-enquiry"]);
const RATE_LIMIT_KEY = "kairo_last_enquiry_ts";
const RATE_LIMIT_MS = 15000;

function getUtmParams(): {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
} {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: (params.get("utm_source") || "").trim().slice(0, 100),
    utm_medium: (params.get("utm_medium") || "").trim().slice(0, 100),
    utm_campaign: (params.get("utm_campaign") || "").trim().slice(0, 100),
  };
}

export async function submitEnquiry(
  input: EnquirySubmissionInput
): Promise<EnquirySubmissionResult> {
  // Honeypot anti-bot guard (R45)
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { ok: false, error: "Unable to process request." };
  }

  // Client rate-limit guard against accidental double submit / spam
  if (typeof window !== "undefined") {
    try {
      const last = Number(window.sessionStorage.getItem(RATE_LIMIT_KEY) || "0");
      if (last && Date.now() - last < RATE_LIMIT_MS) {
        return {
          ok: false,
          error:
            "Your previous enquiry was just received. Please wait a moment before sending another.",
        };
      }
    } catch {
      // sessionStorage unavailable; continue
    }
  }

  const name = input.name.trim().slice(0, 120);
  const phone = input.phone.trim().slice(0, 30);
  const email = input.email.trim().slice(0, 160);
  const destination = ALLOWED_DESTINATIONS.has(input.destination)
    ? input.destination
    : "Not sure yet";
  const formName = ALLOWED_FORMS.has(input.form_name)
    ? input.form_name
    : "single-step";

  if (name.length < 2 || phone.length < 6 || !email.includes("@")) {
    return {
      ok: false,
      error: "Please check your name, phone number and email address.",
    };
  }

  const db = getFirebaseDb();
  if (!db) {
    return {
      ok: false,
      error:
        "Online enquiry delivery is not active yet. Please contact us directly by phone or WhatsApp.",
    };
  }

  const utms = getUtmParams();
  const payload = {
    name,
    phone,
    email,
    destination,
    travel_dates: (input.travel_dates || "").trim().slice(0, 60),
    travel_period: (input.travel_period || "").trim().slice(0, 60),
    adults: (input.adults || "").trim().slice(0, 12),
    children: (input.children || "").trim().slice(0, 12),
    budget: (input.budget || "").trim().slice(0, 60),
    message: (input.message || "").trim().slice(0, 1500),
    form_name: formName,
    trip_slug: (input.trip_slug || "").trim().slice(0, 120),
    page_path:
      typeof window !== "undefined" ? window.location.pathname.slice(0, 200) : "",
    referrer:
      typeof document !== "undefined" ? document.referrer.slice(0, 300) : "",
    utm_source: utms.utm_source,
    utm_medium: utms.utm_medium,
    utm_campaign: utms.utm_campaign,
    created_at: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, "enquiries"), payload);
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      } catch {
        // ignore
      }
    }
    return { ok: true, referenceId: docRef.id.slice(0, 8).toUpperCase() };
  } catch {
    return {
      ok: false,
      error:
        "We could not send your enquiry right now. Please try again or reach us directly on WhatsApp or phone.",
    };
  }
}

export async function submitNewsletterEmail(
  rawEmail: string
): Promise<{ ok: boolean; error?: string }> {
  const email = rawEmail.trim().slice(0, 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }

  const db = getFirebaseDb();
  if (!db) {
    return {
      ok: false,
      error: "Updates signup is not active right now. Please enquire via the contact page.",
    };
  }

  try {
    await addDoc(collection(db, "newsletter_subscribers"), {
      email,
      page_path:
        typeof window !== "undefined" ? window.location.pathname.slice(0, 200) : "",
      created_at: serverTimestamp(),
    });
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Unable to save your email right now. Please try again later.",
    };
  }
}

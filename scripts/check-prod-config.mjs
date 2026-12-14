console.log("Checking production config guard with STRICT_PRODUCTION_CONFIG=true...");

const required = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_PHONE_DISPLAY",
  "NEXT_PUBLIC_PHONE_TEL",
  "NEXT_PUBLIC_WHATSAPP_NUMBER",
  "NEXT_PUBLIC_EMAIL",
  "NEXT_PUBLIC_OPENING_HOURS",
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
];

const missing = required.filter((k) => !process.env[k]);
if (missing.length > 0) {
  console.error(
    "Production config guard blocked launch as expected. Missing:\n- " +
      missing.join("\n- ")
  );
  process.exit(1);
}

console.log("All production config values are present.");

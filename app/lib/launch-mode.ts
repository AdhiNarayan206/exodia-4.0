import { registrationApiUrl } from "@/app/lib/registration-api";

export async function isAmbassadorOnly() {
  if (process.env.EXODIA_AMBASSADOR_ONLY === "false") return false;

  try {
    const response = await fetch(`${registrationApiUrl}/api/launch-mode`, {
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (response.ok) {
      const setting = await response.json();
      if (typeof setting?.ambassadorOnly === "boolean")
        return setting.ambassadorOnly;
    }
  } catch {
    // Keep the prelaunch site gated when the setting cannot be read.
  }
  return process.env.EXODIA_AMBASSADOR_ONLY !== "false";
}

// Web3Forms access key for the Mudra website form. It is a public key by design:
// it can only send submissions to the inbox set for it in Web3Forms.
export const ENQUIRY_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 20000;

/** Sends an enquiry by email. Resolves only when the service confirms it was accepted. */
export async function sendEnquiry(data: FormData): Promise<void> {
  if (!ENQUIRY_ACCESS_KEY) throw new Error("Enquiry form is not configured");
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      access_key: ENQUIRY_ACCESS_KEY,
      subject: `New Mudra website enquiry from ${value("name")}`,
      from_name: "Mudra website",
      replyto: value("email"),
      botcheck: data.get("botcheck") === "on",
      Name: value("name"),
      Email: value("email"),
      Phone: value("phone"),
      Company: value("company") || "Not given",
      Industry: value("industry") || "Not given",
      Requirements: value("requirements") || "Not given"
    })
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) throw new Error(result?.message ?? `HTTP ${response.status}`);
}

import { whatsappUrl } from "../lib/contact";

const GREETING = "Hello Mudra team, I would like to know more about Mudra CRM.";

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-button" href={whatsappUrl(GREETING)} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.5 11.5h7M8.5 14.5h4" /></svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}

"use client";
import { FormEvent, useState } from "react";
import { PHONE_DISPLAY, whatsappUrl } from "../lib/contact";

function buildMessage(data: FormData) {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const lines = [
    "Hello Mudra team, I would like a demo.",
    `Name: ${value("name")}`,
    `Phone: ${value("phone")}`,
    `Email: ${value("email")}`
  ];
  if (value("company")) lines.push(`Company: ${value("company")}`);
  if (value("industry")) lines.push(`Industry: ${value("industry")}`);
  if (value("requirements")) lines.push(`Looking for: ${value("requirements")}`);
  return lines.join("\n");
}

export default function LeadCaptureForm(){
 const [link,setLink]=useState("");
 function handleSubmit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const url=whatsappUrl(buildMessage(new FormData(event.currentTarget)));
  setLink(url);
  window.open(url,"_blank","noopener,noreferrer");
 }
 return <form className="lead-form" onSubmit={handleSubmit}>
 <div className="lead-form-heading"><span>LET'S TALK</span><h3>Request a conversation</h3><p>Fields marked * are required.</p></div>
 <div className="lead-fields">
 <label>Full name *<input name="name" placeholder="Your name" autoComplete="name" required /></label>
 <label>Work email *<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
 <label>Phone number *<input name="phone" type="tel" placeholder="+91" autoComplete="tel" required /></label>
 <label>Company name<input name="company" placeholder="Your organisation" autoComplete="organization" /></label>
 <label className="lead-full">Industry<select name="industry" defaultValue=""><option value="" disabled>Select your industry</option><option>Real Estate</option><option>Education</option><option>General Business</option><option>Other</option></select></label>
 <label className="lead-full">What would you like to explore?<textarea name="requirements" rows={3} placeholder="Tell us briefly about your requirements..." /></label>
 </div><button className="button button-primary lead-submit" type="submit">Send on WhatsApp <span aria-hidden="true">→</span></button>
 {link&&<p className="form-note" role="status">WhatsApp should now be open with your details filled in. Press send there to reach us. If it did not open, <a href={link} target="_blank" rel="noopener noreferrer">open WhatsApp</a> or call {PHONE_DISPLAY}.</p>}
 <p className="form-privacy">This opens WhatsApp with your details filled in. Nothing is sent until you press send.</p></form>;
}

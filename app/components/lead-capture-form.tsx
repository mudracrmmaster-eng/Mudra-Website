"use client";
import { FormEvent, useState } from "react";
import { CONTACT_EMAIL } from "../lib/email";
import { sendEnquiry } from "../lib/enquiry";

type Status = "idle" | "sending" | "sent" | "failed";

export default function LeadCaptureForm(){
 const [status,setStatus]=useState<Status>("idle");
 async function handleSubmit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(status==="sending")return;
  const form=event.currentTarget;
  setStatus("sending");
  try{
   await sendEnquiry(new FormData(form));
   form.reset();
   setStatus("sent");
  }catch(error){
   console.error("Enquiry was not sent",error);
   setStatus("failed");
  }
 }
 return <form className="lead-form" onSubmit={handleSubmit}>
 <div className="lead-form-heading"><span>LET'S TALK</span><h3>Request a conversation</h3><p>Fields marked * are required.</p></div>
 <div className="lead-fields">
 <label>Full name *<input name="name" autoComplete="name" placeholder="Your name" required /></label>
 <label>Work email *<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
 <label>Phone number *<input name="phone" type="tel" autoComplete="tel" placeholder="+91" required /></label>
 <label>Company name<input name="company" autoComplete="organization" placeholder="Your organisation" /></label>
 <label className="lead-full">Industry<select name="industry" defaultValue=""><option value="" disabled>Select your industry</option><option>Real Estate</option><option>Education</option><option>General Business</option><option>Other</option></select></label>
 <label className="lead-full">What would you like to explore?<textarea name="requirements" rows={3} placeholder="Tell us briefly about your requirements..." /></label>
 </div><input className="form-trap" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
 <button className="button button-primary lead-submit" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":"Submit enquiry"} <span aria-hidden="true">→</span></button>
 {status==="sent"&&<p className="form-note" role="status">Thank you. Your enquiry has been sent, and our team will get back to you soon.</p>}
 {status==="failed"&&<p className="form-note form-note-error" role="alert">Sorry, your enquiry could not be sent. Your details are still in the form, so please try again, call <a href="tel:+918957232831">+91 89572 32831</a> or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
 <p className="form-privacy">Your details will be used by the Mudra team to respond to your enquiry.</p></form>;
}

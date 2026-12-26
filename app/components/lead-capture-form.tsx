"use client";
import { FormEvent, useState } from "react";
import { CONTACT_EMAIL } from "../lib/email";
export default function LeadCaptureForm(){
 const [submitted,setSubmitted]=useState(false);
 function handleSubmit(event:FormEvent<HTMLFormElement>){event.preventDefault();setSubmitted(true);}
 return <form className="lead-form" onSubmit={handleSubmit}>
 <div className="lead-form-heading"><span>LET'S TALK</span><h3>Request a conversation</h3><p>Fields marked * are required.</p></div>
 <div className="lead-fields">
 <label>Full name *<input name="name" placeholder="Your name" required /></label>
 <label>Work email *<input name="email" type="email" placeholder="you@company.com" required /></label>
 <label>Phone number *<input name="phone" type="tel" placeholder="+91" required /></label>
 <label>Company name<input name="company" placeholder="Your organisation" /></label>
 <label className="lead-full">Industry<select name="industry" defaultValue=""><option value="" disabled>Select your industry</option><option>Real Estate</option><option>Education</option><option>General Business</option><option>Other</option></select></label>
 <label className="lead-full">What would you like to explore?<textarea name="requirements" rows={3} placeholder="Tell us briefly about your requirements..." /></label>
 </div><button className="button button-primary lead-submit" type="submit">Submit enquiry <span aria-hidden="true">→</span></button>
 {submitted&&<p className="form-note" role="status">Thanks for your interest. This enquiry form is currently a preview and does not save submissions yet. Please call +91 89572 32831 or email {CONTACT_EMAIL} to reach our team.</p>}
 <p className="form-privacy">Your details will be used by the Mudra team to respond to your enquiry.</p></form>;
}

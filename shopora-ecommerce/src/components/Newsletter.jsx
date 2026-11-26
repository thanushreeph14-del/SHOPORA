import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  function submit(e) { e.preventDefault(); if (email.trim()) setDone(true); }
  return <section className="newsletter"><div className="newsletter-inner"><span className="eyebrow">THE SHOPORA NOTE</span><h2>A good thing in your inbox.</h2><p>Fresh finds, thoughtful edits and little reasons to look forward to the everyday.</p>
    {done ? <div className="success-note"><Check size={18}/> You're on the list. Thank you!</div> : <form onSubmit={submit} className="newsletter-form"><input type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowRight size={19}/></button></form>}
    <small>By subscribing, you agree to receive Shopora updates.</small></div></section>;
}
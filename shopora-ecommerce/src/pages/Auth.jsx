import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
export default function Auth({mode}) {
  const [submitted,setSubmitted]=useState(false); const register=mode==="register";
  return <section className="auth-page container"><div className="auth-card"><span className="eyebrow">WELCOME TO SHOPORA</span><h1>{register?"Make yourself at home.":"Lovely to see you again."}</h1><p>{register?"Create an account for a more personal shopping experience.":"Sign in to pick up right where you left off."}</p>
    {submitted?<div className="success-note"><CheckCircle2/> Demo form submitted. Authentication is not connected to a backend.</div>:<form onSubmit={(e)=>{e.preventDefault();setSubmitted(true);}} className="auth-form">{register&&<label>Your name<input required placeholder="Full name"/></label>}<label>Email address<input type="email" required placeholder="you@example.com"/></label><label>Password<input type="password" required minLength="6" placeholder="At least 6 characters"/></label><button className="button button-dark">{register?"Create account":"Sign in"} <ArrowRight size={16}/></button></form>}
    <div className="auth-switch">{register?"Already have an account?":"New to Shopora?"} <Link to={register?"/login":"/register"}>{register?"Sign in":"Create an account"}</Link></div></div></section>;
}
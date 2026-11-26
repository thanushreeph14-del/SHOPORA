import { Link } from "react-router-dom";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div><Link to="/" className="brand footer-brand">shopora<span>.</span></Link><p>Thoughtful finds for everyday living.<br/>Good things, picked with you in mind.</p></div>
      <div><h4>Explore</h4><Link to="/products">Shop all</Link><Link to="/wishlist">Your wishlist</Link><Link to="/cart">Shopping bag</Link></div>
      <div><h4>Need a hand?</h4><a href="mailto:hello@shopora.example">Contact us</a><a href="#top">Shipping & returns</a><a href="#top">FAQs</a></div>
      <div><h4>Stay in the loop</h4><p>Little updates. Lovely finds.</p><div className="socials"><a href="#top" aria-label="Instagram"><Instagram size={18}/></a><a href="#top" aria-label="Facebook"><Facebook size={18}/></a><a href="mailto:hello@shopora.example" aria-label="Email"><ArrowUpRight size={18}/></a></div></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 Shopora. Made for everyday.</span><span>Designed with a little extra care ✦</span></div>
  </footer>;
}
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy"><span className="eyebrow"><i/> THE EVERYDAY EDIT — VOL. 01</span><h1>Find your<br/><em>everyday</em> favourite.</h1><p>Considered pieces, little upgrades and feel-good finds for the way you live.</p><Link className="button button-dark" to="/products">Explore the collection <ArrowUpRight size={17}/></Link><div className="hero-footnote">A little more you, in every detail.</div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1300&q=90" alt="Warm, minimal lifestyle interior"/><div className="hero-sticker">GOOD<br/>THINGS<br/><span>LIVE HERE ✳</span></div><div className="hero-caption">OBJECTS FOR A LIFE WELL LIVED <span>01 / 04</span></div></div>
    </section>
    <section className="trust-strip container"><div><Truck/><span><b>Complimentary delivery</b><small>On orders over ₹1,999</small></span></div><div><ShieldCheck/><span><b>Thoughtfully selected</b><small>Quality over quantity</small></span></div><div><RefreshCw/><span><b>Easy returns</b><small>30-day return window</small></span></div></section>
    <section className="section container"><div className="section-heading"><div><span className="eyebrow">A FEW GOOD THINGS</span><h2>Picked for your day.</h2><p>Useful, lovely and ready to make themselves at home.</p></div><Link className="text-link" to="/products">Shop everything <ArrowRight size={16}/></Link></div><div className="product-grid">{products.slice(0,4).map((p) => <ProductCard key={p.id} product={p}/>)}</div></section>
    <section className="category-feature container"><div className="category-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85" alt="Calm home interior"/></div><div className="category-copy"><span className="eyebrow">MAKE ROOM FOR SLOW</span><h2>Little comforts.<br/><em>Big difference.</em></h2><p>From the first coffee to the last page of the day, find pieces that make home feel a little more like yours.</p><Link className="button button-outline" to="/products?category=Home">Explore home living <ArrowUpRight size={17}/></Link><span className="category-index">02 — THE HOME EDIT</span></div></section>
    <section className="quote-band"><span>✳</span><p>“The best things aren't always big.<br/>Sometimes they're the little things, done well.”</p><small>THE SHOPORA POINT OF VIEW</small></section>
    <Newsletter/>
  </>;
}
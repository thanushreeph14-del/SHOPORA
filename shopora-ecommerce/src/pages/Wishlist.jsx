import { useSelector, useDispatch } from "react-redux";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { removeWishlistItem } from "../features/wishlist/wishlistSlice";
export default function Wishlist() {
  const items=useSelector((s)=>s.wishlist.items); const dispatch=useDispatch();
  return <section className="container listing-page"><div className="page-intro compact"><span className="eyebrow">SAVED FOR LATER</span><h1>Your little <em>love list.</em></h1><p>All the things that caught your eye.</p></div>
    {items.length?<><p className="result-count">{items.length} saved {items.length===1?"item":"items"}</p><div className="product-grid">{items.map((p)=><div className="wishlist-card" key={p.id}><ProductCard product={p}/><button className="remove-wishlist" onClick={()=>dispatch(removeWishlistItem(p.id))}>Remove from list</button></div>)}</div></>:<div className="empty-state"><Heart size={38}/><h2>Nothing saved. Yet.</h2><p>When something feels just right, save it here.</p><Link to="/products" className="button button-dark">Find your favourites <ArrowRight size={16}/></Link></div>}
  </section>;
}
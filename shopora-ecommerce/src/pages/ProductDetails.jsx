import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ArrowLeft, Heart, ShoppingBag, Star, Truck } from "lucide-react";
import { products } from "../data/products";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const money=(n)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
export default function ProductDetails() {
  const { id }=useParams(); const product=products.find((p)=>p.id===Number(id)); const dispatch=useDispatch(); const navigate=useNavigate();
  const wished=useSelector((s)=>s.wishlist.items.some((p)=>p.id===product?.id));
  if(!product) return <div className="container empty-state"><h2>We couldn't find that item.</h2><Link className="button button-dark" to="/products">Back to shop</Link></div>;
  return <section className="container detail-page">
    <Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to the collection</Link>
    <div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name}/><span className="product-tag">{product.tag}</span></div>
      <div className="detail-copy"><span className="eyebrow">{product.category.toUpperCase()} / SHOPORA EDIT</span><h1>{product.name}</h1><div className="detail-rating"><Star size={15} fill="currentColor"/> {product.rating} <span>({product.reviews} reviews)</span></div><div className="detail-price">{money(product.price)} {product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><p className="detail-description">{product.description}</p><div className="detail-line"><span>Colour</span><b>{product.color}</b></div><div className="detail-line"><span>Availability</span><b className="in-stock">In stock · Ready to ship</b></div><div className="detail-actions"><button className="button button-dark" onClick={()=>{dispatch(addToCart(product));navigate("/cart");}}><ShoppingBag size={17}/> Add to bag</button><button className={`button button-outline ${wished?"is-wished":""}`} onClick={()=>dispatch(toggleWishlist(product))}><Heart size={17} fill={wished?"currentColor":"none"}/> {wished?"Saved":"Add to wishlist"}</button></div><div className="delivery-note"><Truck size={18}/><span><b>A little delivery perk</b><small>Free shipping on orders over ₹1,999. Easy returns within 30 days.</small></span></div><div className="detail-note"><b>THE SHOPORA PROMISE</b><p>Thoughtfully selected. Made to fit into your everyday.</p></div></div>
    </div><div className="section related"><div className="section-heading"><div><span className="eyebrow">MORE TO LOVE</span><h2>You may also like.</h2></div></div><div className="product-grid">{products.filter((p)=>p.id!==product.id).slice(0,4).map((p)=><ProductCard key={p.id} product={p}/>)}</div></div>
  </section>;
}
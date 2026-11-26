import { Heart, Star, ShoppingBag, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";

const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wished = useSelector((state) => state.wishlist.items.some((item) => item.id === product.id));
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/products/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`wish-button ${wished ? "active" : ""}`} onClick={() => dispatch(toggleWishlist(product))} aria-label="Toggle wishlist"><Heart size={17} fill={wished ? "currentColor" : "none"}/></button>
      <button className="quick-add" onClick={() => dispatch(addToCart(product))}><ShoppingBag size={15}/> Add to bag</button>
    </div>
    <div className="product-info">
      <div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={12} fill="currentColor"/> {product.rating}</span></div>
      <Link to={`/products/${product.id}`} className="product-name">{product.name}<ArrowUpRight size={15}/></Link>
      <div className="price-row"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
    </div>
  </article>;
}
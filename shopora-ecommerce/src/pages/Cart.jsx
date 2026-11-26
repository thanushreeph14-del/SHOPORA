import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "../features/cart/cartSlice";
import { useState } from "react";

const money=(n)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
export default function Cart() {
  const items=useSelector((s)=>s.cart.items); const dispatch=useDispatch(); const [checkout,setCheckout]=useState(false);
  const count=items.reduce((s,i)=>s+i.quantity,0); const subtotal=items.reduce((s,i)=>s+i.price*i.quantity,0); const shipping=subtotal===0||subtotal>=1999?0:99;
  if(checkout) return <section className="container checkout-success"><CheckCircle2 size={54}/><span className="eyebrow">DEMO CHECKOUT</span><h1>You're all set!</h1><p>This is a frontend project, so no payment was taken. Your demo order has been placed successfully.</p><button className="button button-dark" onClick={()=>{dispatch(clearCart());setCheckout(false);}}>Continue shopping</button></section>;
  return <section className="container cart-page"><div className="page-intro compact"><span className="eyebrow">YOUR SHOPORA BAG</span><h1>A few good <em>choices.</em></h1><p>{count} {count===1?"item":"items"} in your bag</p></div>
    {!items.length ? <div className="empty-state cart-empty"><ShoppingBag size={40}/><h2>Your bag is taking a little break.</h2><p>Let's find something lovely for your everyday.</p><Link className="button button-dark" to="/products">Explore the collection</Link></div> :
    <div className="cart-layout"><div className="cart-items"><div className="cart-heading"><span>ITEM</span><span>QUANTITY</span><span>SUBTOTAL</span></div>{items.map((item)=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span>{item.category}</span><Link to={`/products/${item.id}`}>{item.name}</Link><b>{money(item.price)}</b><button className="remove-link" onClick={()=>dispatch(removeFromCart(item.id))}><Trash2 size={13}/> Remove</button></div><div className="quantity-control"><button onClick={()=>dispatch(decreaseQuantity(item.id))} aria-label="Decrease"><Minus size={13}/></button><span>{item.quantity}</span><button onClick={()=>dispatch(increaseQuantity(item.id))} aria-label="Increase"><Plus size={13}/></button></div><strong className="item-subtotal">{money(item.price*item.quantity)}</strong></div>)}<Link to="/products" className="back-link"><ArrowLeft size={15}/> Keep browsing</Link></div>
      <aside className="order-summary"><span className="eyebrow">THE TOTALS</span><h2>Order summary</h2><div><span>Subtotal · {count} items</span><b>{money(subtotal)}</b></div><div><span>Delivery</span><b>{shipping===0?"Complimentary":money(shipping)}</b></div>{shipping>0&&<p className="shipping-hint">You're {money(1999-subtotal)} away from complimentary delivery.</p>}<div className="summary-total"><span>Total</span><b>{money(subtotal+shipping)}</b></div><button className="button button-dark checkout-button" onClick={()=>setCheckout(true)}>Continue to checkout <span>→</span></button><small>Secure demo checkout · No payment required</small></aside>
    </div>}
  </section>;
}
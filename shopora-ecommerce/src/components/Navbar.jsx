import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Heart, Search, Sun, Moon, Menu } from "lucide-react";
import { useState } from "react";
import { toggleDarkMode } from "../features/cart/cartSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  const wishCount = useSelector((state) => state.wishlist.items.length);
  const dark = useSelector((state) => state.cart.darkMode);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="nav-inner container">
        <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu size={21}/></button>
        <Link to="/" className="brand">shopora<span>.</span><small>THE EVERYDAY EDIT</small></Link>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>Shop all</NavLink>
          <NavLink to="/products?category=Home" onClick={() => setMenuOpen(false)}>Home living</NavLink>
          <NavLink to="/products?category=Tech" onClick={() => setMenuOpen(false)}>Tech</NavLink>
        </nav>
        <div className="nav-actions">
          <Link className="icon-btn search-link" to="/products" aria-label="Search"><Search size={19}/></Link>
          <button className="icon-btn" onClick={() => dispatch(toggleDarkMode())} aria-label="Toggle theme">{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <Link className="icon-btn" to="/wishlist" aria-label="Wishlist"><Heart size={19}/>{wishCount > 0 && <i className="count">{wishCount}</i>}</Link>
          <Link className="icon-btn cart-nav" to="/cart" aria-label="Shopping cart"><ShoppingBag size={20}/>{count > 0 && <i className="count">{count}</i>}</Link>
        </div>
      </div>
    </header>
  );
}
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  useEffect(() => { setCategory(params.get("category") || "All"); }, [params]);
  useEffect(() => { const timer = setTimeout(() => setLoading(false), 250); return () => clearTimeout(timer); }, []);
  const filtered = useMemo(() => {
    let list = products.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [category, search, sort]);
  return <section className="listing-page container">
    <div className="page-intro"><span className="eyebrow">THE SHOPORA COLLECTION</span><h1>Good things, <em>all in one place.</em></h1><p>Browse the little upgrades and everyday favourites we've picked out for you.</p></div>
    <div className="listing-toolbar"><div className="category-tabs">{categories.map((c) => <button key={c} className={category===c?"selected":""} onClick={() => {setCategory(c);setParams(c==="All"?{}:{category:c});}}>{c}</button>)}</div><div className="filter-tools"><label className="search-box"><Search size={16}/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Find something..."/></label><label className="sort-box"><SlidersHorizontal size={15}/><select value={sort} onChange={(e)=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div>
    {loading ? <div className="loading-state">Gathering the good things...</div> : filtered.length ? <><p className="result-count">{filtered.length} thoughtfully picked {filtered.length===1?"item":"items"}</p><div className="product-grid">{filtered.map((p)=><ProductCard key={p.id} product={p}/>)}</div></> : <div className="empty-state"><h3>Nothing here just yet.</h3><p>Try another search or category.</p><button className="button button-dark" onClick={()=>{setSearch("");setCategory("All");setParams({});}}>Clear filters</button></div>}
  </section>;
}
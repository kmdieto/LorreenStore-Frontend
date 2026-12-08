import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/cartContext";
import { productAPI } from "../services/api";
import "../styles/ProductsPage.css";

const samples = [
  ["Classic Purple Handbag", "Bags & Accessories", 79.99, "/clothing.jpg", "New"], ["Elegant Summer Dress", "Women's Fashion", 49.99, "/clothes.jpg", "New"],
  ["Street Style Sneakers", "Footwear", 149.99, "/clothes.jpg", "-15%", 175], ["Rose Gold Classic Watch", "Watches & Jewelry", 129.99, "/Electronics.png"],
  ["Aviator Sunglasses", "Lifestyle Essentials", 29.99, "/Electronics.png"], ["Urban Travel Backpack", "Bags & Accessories", 59.99, "/clothing.jpg"],
  ["Luxury Perfume – Violet", "Lifestyle Essentials", 39.99, "/clothes.jpg", "New"], ["Gold Pendant Set", "Watches & Jewelry", 89.99, "/Electronics.png"],
].map(([name, category, price, image, badge, oldPrice], index) => ({ id: `sample-${index}`, name, category, price, image, badge, oldPrice }));
const categories = [["all", "All Products", "▦"], ["accessories", "Bags & Accessories", "♧"], ["fashion", "Women's Fashion", "♙"], ["footwear", "Footwear", "♧"], ["jewelry", "Watches & Jewelry", "♢"], ["lifestyle", "Lifestyle Essentials", "▱"]];
const categoryOf = (p) => p.category?.name || p.category || "Lifestyle Essentials";
const imageOf = (p) => p.image || p.image_url || p.images?.[0]?.image_url || p.images?.[0] || "/images/lorreen-hero-muse.png";
const priceOf = (p) => Number(p.price || 0);

export default function ProductsPage() {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("all");
  const [price, setPrice] = useState(500);
  const [sort, setSort] = useState("popular");
  const [list, setList] = useState(false);
  const [likes, setLikes] = useState([]);
  const [qtyById, setQtyById] = useState({});

  useEffect(() => setActive(searchParams.get("category") || "all"), [searchParams]);
  useEffect(() => { let alive = true; productAPI.getAll().then(({ data }) => alive && setProducts(Array.isArray(data) ? data : data.results || [])).catch(() => {}).finally(() => alive && setLoading(false)); return () => { alive = false; }; }, []);

  const catalogue = products.length ? products : samples;
  const shown = useMemo(() => catalogue.filter(p => { const name = categoryOf(p).toLowerCase(); const matches = active === "all" || name.includes(active) || (active === "accessories" && name.includes("bag")) || (active === "electronics" && name.includes("lifestyle")); return matches && priceOf(p) <= price; }).sort((a,b) => sort === "low" ? priceOf(a)-priceOf(b) : sort === "high" ? priceOf(b)-priceOf(a) : 0), [catalogue, active, price, sort]);
  const toggle = id => setLikes(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);

  const getQty = (id) => qtyById[id] || 1;
  const changeQty = (id, nextQty) => {
    const safeQty = Math.max(1, Number(nextQty) || 1);
    setQtyById((prev) => ({ ...prev, [id]: safeQty }));
  };

  return <main className="shop-page"><section className="shop-shell">
    <aside className="shop-sidebar"><div className="category-title"><i>▦</i>Shop by Category</div><div className="category-list">{categories.map(([value,label,icon], i) => <button onClick={() => setActive(value)} className={active === value ? "selected" : ""} key={value}><i>{icon}</i>{label}<b>{i ? Math.ceil(catalogue.length / 5) : catalogue.length}</b></button>)}</div>
      <div className="filter-box"><h3>☷ &nbsp;Filter by Price</h3><div><span>$0</span><span>${price}+</span></div><input aria-label="Maximum price" type="range" min="0" max="500" step="10" value={price} onChange={e => setPrice(+e.target.value)} /><button onClick={() => setPrice(500)}>Reset Filter</button></div>
      <div className="filter-box colors"><h3>✣ &nbsp;Filter by Color</h3><div>{["#151719","#fff","#6121bd","#2aafa9","#ef4c88","#e9b189"].map(c => <button style={{background:c}} aria-label="Color filter" key={c} />)}<button>+</button></div></div>
      <div className="offer-card"><i>◆</i><div><strong>Special Offer!</strong><p>Get 20% off on your first order<br />Use code: <b>LORREEN20</b></p></div></div></aside>
    <div className="shop-content"><div className="shop-heading"><div><p>Home <span>›</span> Shop</p><h1>Shop All Products</h1><em>Discover our amazing collection</em></div><div className="view-controls"><label>Sort by:<select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></label><button onClick={()=>setList(false)} className={!list ? "active" : ""}>▦</button><button onClick={()=>setList(true)} className={list ? "active" : ""}>☰</button></div></div>
      <div className="arrival-banner"><i>▱</i><div><h2>New Styles Just Dropped!</h2><p>Check out our latest arrivals</p></div><button>Shop New Arrivals <span>→</span></button><b>❋</b></div>
      {loading ? <div className="shop-loading">Loading the collection…</div> : <div className={`catalogue-grid ${list ? "list-view" : ""}`}>{shown.map((p,index) => <article className="catalogue-card" key={p.id}><Link to={`/products/${p.id}`} className={`catalogue-image style-${index%4}`}><img src={imageOf(p)} alt={p.name} onError={e=>{e.currentTarget.src="/images/lorreen-hero-muse.png"}} />{p.badge && <small className={p.badge === "-15%" ? "sale" : ""}>{p.badge}</small>}<button onClick={e=>{e.preventDefault();toggle(p.id)}} className={likes.includes(p.id) ? "liked" : ""}>♡</button></Link><div className="catalogue-info"><Link to={`/products/${p.id}`}><h3>{p.name}</h3></Link><p>{categoryOf(p)}</p><div className="catalogue-footer"><span><strong>${priceOf(p).toFixed(2)}</strong>{p.oldPrice && <del>${p.oldPrice.toFixed(2)}</del>}</span><div className="qty-stepper"><button type="button" onClick={() => changeQty(p.id, getQty(p.id) - 1)}>-</button><span>{getQty(p.id)}</span><button type="button" onClick={() => changeQty(p.id, getQty(p.id) + 1)}>+</button></div><button onClick={()=>addToCart(p, getQty(p.id))}>Add to cart</button></div>{index < 2 && <aside><i/><i/><i/></aside>}</div></article>)}</div>}
      <div className="pagination"><button disabled>←</button><button className="current">1</button><button>2</button><button>3</button><button>4</button><span>…</span><button>9</button><button>→</button></div></div></section>
    <section className="shop-benefits">{[["♧","Free Delivery","On orders over $50"],["♢","Secure Payment","100% protected"],["↶","Easy Returns","30-day return"],["♧","24/7 Support","We're here to help"]].map(x=><div key={x[1]}><i>{x[0]}</i><span><b>{x[1]}</b><small>{x[2]}</small></span></div>)}</section></main>;
}

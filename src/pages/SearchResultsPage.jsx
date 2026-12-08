import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/cartContext";
import { productAPI } from "../services/api";
import "../styles/SearchResultsPage.css";

const fallbackImage = "/images/lorreen-hero-muse.png";

function productImages(product) {
  const list = Array.isArray(product.images) ? product.images : [];
  const urls = list
    .map((image) => image?.image_url || image?.image)
    .filter(Boolean);

  if (urls.length > 0) return urls;
  return [product.image || product.image_url || fallbackImage];
}

function SearchProductCard({ product }) {
  const { addToCart } = useCart();
  const images = productImages(product);
  const [activeIndex, setActiveIndex] = useState(0);
  const [qty, setQty] = useState(1);

  return (
    <div className="search-product-card">
      <div className="product-visual-wrap">
        <img
          className="product-visual-image"
          src={images[activeIndex] || fallbackImage}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />

        {images.length > 1 && (
          <div className="product-dot-row" aria-label="Product image navigation">
            {images.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                aria-label={`View product image ${index + 1}`}
                className={index === activeIndex ? "active" : ""}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="product-body">
        <p className="category-name">{product.category?.name || product.categoryName || product.category || "Uncategorized"}</p>
        <h3>{product.name}</h3>
        <div className="price-row">
          <strong>Ksh {Number(product.price || 0).toFixed(2)}</strong>
          <div className="mini-qty-stepper">
            <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))}>-</button>
            <span>{qty}</span>
            <button type="button" onClick={() => setQty((value) => value + 1)}>+</button>
          </div>
          <button type="button" onClick={() => addToCart(product, qty)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState((searchParams.get("q") || "").trim());

  const query = (searchParams.get("q") || "").trim();

  useEffect(() => {
    setSearchText(query);
  }, [query]);

  useEffect(() => {
    let alive = true;

    productAPI
      .getAll()
      .then(({ data }) => {
        if (alive) setProducts(Array.isArray(data) ? data : data?.results || []);
      })
      .catch(() => {
        if (alive) setProducts([]);
      });

    return () => {
      alive = false;
    };
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const nextQuery = searchText.trim();
    navigate(nextQuery ? `/search?q=${encodeURIComponent(nextQuery)}` : "/search");
  };

  const filteredProducts = useMemo(() => {
    const safeQuery = query.toLowerCase();
    return products.filter((product) => {
      if (!safeQuery) return true;

      const categoryName = product.category?.name || product.categoryName || product.category || "";
      const haystack = [product.name || "", product.description || "", categoryName].join(" ").toLowerCase();
      return haystack.includes(safeQuery);
    });
  }, [products, query]);

  const changeQty = (id, value) => {
    const nextQty = Math.max(1, Number(value) || 1);
    setSearchText((prev) => prev);
  };

  return (
    <div className="search-results-shell">
      <div className="search-results-card">
        <div className="search-header-row">
          <div>
            <p className="crumbs">Home / Search</p>
            <h1>Search Results</h1>
          </div>
          <div className="search-pill">{filteredProducts.length} results</div>
        </div>

        <form className="search-toolbar" onSubmit={handleSearch}>
          <div className="search-input-wrap">
            <span>⌕</span>
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search for products..."
              aria-label="Search products"
            />
          </div>
          <button type="submit" className="search-submit-btn">Search</button>
          <select defaultValue="relevance">
            <option value="relevance">Sort: Relevance</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </form>

        <div className="search-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <SearchProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="empty-state">
              <h3>No results found</h3>
              <Link to="/products">Browse all products</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

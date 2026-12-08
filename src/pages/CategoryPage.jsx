import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categoryAPI, productAPI } from "../services/api";
import "../styles/CategoryPage.css";

const fallbackCategories = [
  "Bags & Accessories",
  "Women's Fashion",
  "Men's Fashion",
  "Footwear",
  "Watches & Jewelry",
  "Home & Living",
  "Beauty & Personal Care",
  "Electronics",
  "Lifestyle Essentials",
  "Toys & Games",
];

const fallbackImage = (name) => {
  const value = name.toLowerCase();
  if (value.includes("electronic")) return "/Electronics.png";
  if (value.includes("fashion") || value.includes("clothing")) return "/clothing.jpg";
  if (value.includes("footwear") || value.includes("shoe")) return "/clothes.jpg";
  if (value.includes("bag") || value.includes("accessor")) return "/clothing.jpg";
  return "/images/lorreen-hero-muse.png";
};

function productImage(product) {
  const firstImage = product?.images?.[0];
  return firstImage?.image_url || firstImage?.image || product?.image || product?.image_url;
}

export default function CategoryPage() {
  const [categories, setCategories] = useState(fallbackCategories.map((name) => ({ name })));
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([categoryAPI.getAll(), productAPI.getAll()])
      .then(([categoryResult, productResult]) => {
        if (!active) return;
        const categoryData = Array.isArray(categoryResult.data)
          ? categoryResult.data
          : categoryResult.data?.results || [];
        const productData = Array.isArray(productResult.data)
          ? productResult.data
          : productResult.data?.results || [];
        setCategories(categoryData.length ? categoryData : fallbackCategories.map((name) => ({ name })));
        setProducts(productData);
      })
      .catch(() => {
        if (active) setCategories(fallbackCategories.map((name) => ({ name })));
      });

    return () => { active = false; };
  }, []);

  return (
    <main className="category-shell">
      <section className="category-hero">
        <div className="category-hero-copy">
          <p className="category-eyebrow">Find your next favorite</p>
          <h1>Our Categories</h1>
          <p className="category-subtitle">Explore collections picked to make every day feel a little more you.</p>
          <span className="category-accent" />
        </div>
        <div className="category-hero-art" role="img" aria-label="Lorreen Store shopping bags" />
        <div className="category-hero-script" aria-hidden="true">Shop by<br />category</div>
      </section>

      <section className="category-content" aria-label="Product categories">
        <div className="category-section-heading">
          <div><span>Browse the store</span><h2>Find your style</h2></div>
          <Link to="/products" className="shop-all-link">View all products <span aria-hidden="true">→</span></Link>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => {
            const name = category.name || "Uncategorized";
            const matchingProduct = products.find((product) => {
              const productCategory = product.category?.name || product.categoryName || product.category || "";
              return String(productCategory).toLowerCase() === name.toLowerCase();
            });
            const image = productImage(matchingProduct) || fallbackImage(name);
            return (
              <Link
                to={`/products?category=${encodeURIComponent(name)}`}
                key={category.id || name}
                className={`category-item category-tone-${index % 5}`}
              >
                <div className="category-image-wrap">
                  <img src={image} alt="" loading="lazy" onError={(event) => { event.currentTarget.src = fallbackImage(name); }} />
                  <span className="category-image-arrow" aria-hidden="true">→</span>
                </div>
                <div className="category-item-footer">
                  <span><strong>{name}</strong><small>Explore collection</small></span>
                  <span className="category-arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="category-benefits">
          <div><span className="benefit-icon">✓</span><span><strong>Secure Checkout</strong><small>Shop with confidence</small></span></div>
          <div><span className="benefit-icon">↗</span><span><strong>Fast, Reliable Delivery</strong><small>Across Kenya</small></span></div>
          <div><span className="benefit-icon">◉</span><span><strong>Here to Help</strong><small>Friendly customer support</small></span></div>
        </div>
      </section>
    </main>
  );
}

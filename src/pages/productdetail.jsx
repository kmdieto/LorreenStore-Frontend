import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/cartContext";
import { productAPI } from "../services/api";
import "../styles/ProductDetail.css";

const fallbackImage = "/images/lorreen-hero-muse.png";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let alive = true;

    const fetchProduct = async () => {
      try {
        const { data } = await productAPI.getById(id);
        if (!alive) return;

        setProduct(data);
        setActiveImageIndex(0);
      } catch {
        if (alive) setError("Failed to load product. Please check your API connection.");
      } finally {
        if (alive) setLoading(false);
      }
    };

    fetchProduct();
    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return null;

  const gallery = Array.isArray(product.images) && product.images.length > 0
    ? product.images.map((image) => image?.image_url || image?.image).filter(Boolean)
    : [product.image || product.image_url || fallbackImage];

  const currentImage = gallery[activeImageIndex] || gallery[0] || fallbackImage;

  return (
    <div className="product-detail-container">
      <div className="product-images">
        <div className="product-main-image-wrap">
          <img src={currentImage} alt={product.name} onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }} />
        </div>

        {gallery.length > 1 && (
          <>
            <div className="product-thumbnails">
              {gallery.map((src, idx) => (
                <img
                  key={`${src}-${idx}`}
                  src={src}
                  alt={`${product.name} ${idx + 1}`}
                  className={idx === activeImageIndex ? "active" : ""}
                  onClick={() => setActiveImageIndex(idx)}
                />
              ))}
            </div>

            <div className="product-dot-row" aria-label="Product image navigation">
              {gallery.map((src, idx) => (
                <button
                  key={`dot-${idx}`}
                  type="button"
                  className={idx === activeImageIndex ? "active" : ""}
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="product-details">
        <h2>{product.name}</h2>
        <p className="price">Ksh {Number(product.price || 0).toFixed(2)}</p>
        <p>{product.description}</p>

        <div className="detail-qty-row">
          <div className="qty-stepper detail-stepper">
            <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>-</button>
            <span>{quantity}</span>
            <button type="button" onClick={() => setQuantity((value) => value + 1)}>+</button>
          </div>
          <button onClick={() => addToCart(product, quantity)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

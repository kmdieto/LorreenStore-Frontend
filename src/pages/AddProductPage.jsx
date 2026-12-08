import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL, categoryAPI } from "../services/api";
import "../styles/AddProductPage.css";

const MAX_IMAGES = 5;

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category_id: "",
  stock: "10",
};

export default function AddProductPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [images, setImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let alive = true;

    categoryAPI
      .getAll()
      .then(({ data }) => {
        const items = Array.isArray(data) ? data : data?.results || [];
        if (alive) setCategories(items);
      })
      .catch(() => {
        if (alive) setCategories([]);
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    const remainingSlots = MAX_IMAGES - images.length;

    if (selectedFiles.length === 0) {
      return;
    }

    if (selectedFiles.length > remainingSlots) {
      setError(`You can upload up to ${MAX_IMAGES} images total.`);
      event.target.value = "";
      return;
    }

    const nextImages = [...images, ...selectedFiles];
    const nextPreviews = [...previewUrls, ...selectedFiles.map((file) => URL.createObjectURL(file))];

    setImages(nextImages);
    setPreviewUrls(nextPreviews);
    setError("");
    event.target.value = "";
  };

  const removeImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
    setPreviewUrls((prev) => {
      const urlToRevoke = prev[indexToRemove];
      if (urlToRevoke) URL.revokeObjectURL(urlToRevoke);
      return prev.filter((_, index) => index !== indexToRemove);
    });
  };

  const resetForm = () => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    setImages([]);
    setPreviewUrls([]);
    setForm(emptyForm);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name || !form.description || !form.price || !form.category_id) {
      setError("Please complete all required fields.");
      return;
    }

    if (images.length > MAX_IMAGES) {
      setError(`You can upload a maximum of ${MAX_IMAGES} images.`);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL.replace(/\/+$/, "")}/api/products/create/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          stock: Number(form.stock || 0),
          category_id: Number(form.category_id),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.detail || data?.error || "Unable to create product.");
      }

      const productId = data?.id;

      if (images.length > 0 && productId) {
        const uploadData = new FormData();
        uploadData.append("product", String(productId));
        images.forEach((image) => uploadData.append("images", image));

        const uploadResponse = await fetch(`${API_URL.replace(/\/+$/, "")}/api/upload-images/`, {
          method: "POST",
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json().catch(() => ({}));

        if (!uploadResponse.ok) {
          throw new Error(uploadResult?.error || "Product was created but image upload failed.");
        }
      }

      setSuccess(images.length ? "Product and images uploaded successfully." : "Product created successfully.");
      setForm(emptyForm);
      setImages([]);
      setPreviewUrls((prev) => {
        prev.forEach((url) => URL.revokeObjectURL(url));
        return [];
      });

      setTimeout(() => {
        navigate("/products");
      }, 700);
    } catch (err) {
      setError(err.message || "Unable to create product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-card">
        <div className="add-product-header">
          <div>
            <p className="crumbs">Admin / Products / New</p>
            <h1>Add New Product</h1>
          </div>
          <button type="button" className="secondary-btn" onClick={() => navigate("/products")}>
            Back to Products
          </button>
        </div>

        <form className="add-product-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field-group full-width">
              <label htmlFor="name">Product name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Enter product name" />
            </div>

            <div className="field-group full-width">
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" value={form.description} onChange={handleChange} placeholder="Describe the product" rows="4" />
            </div>

            <div className="field-group">
              <label htmlFor="price">Price</label>
              <input id="price" name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" />
            </div>

            <div className="field-group">
              <label htmlFor="stock">Stock</label>
              <input id="stock" name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="10" />
            </div>

            <div className="field-group full-width">
              <label htmlFor="category_id">Category</label>
              <select id="category_id" name="category_id" value={form.category_id} onChange={handleChange}>
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group full-width image-section">
              <label>
                Product images
                <span className="image-limit">Up to {MAX_IMAGES} images</span>
              </label>

              <div className="image-upload-box">
                {previewUrls.length > 0 ? (
                  <div className="image-preview-grid">
                    {previewUrls.map((url, index) => (
                      <div key={`${url}-${index}`} className="image-preview-item">
                        <img src={url} alt={`Product preview ${index + 1}`} />
                        <button type="button" className="remove-image-btn" onClick={() => removeImage(index)}>
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty-image-text">No images selected yet.</p>
                )}

                <label className={`upload-trigger ${images.length >= MAX_IMAGES ? "disabled" : ""}`}>
                  <input type="file" accept="image/*" multiple onChange={handleImageChange} disabled={images.length >= MAX_IMAGES} />
                  Add image
                </label>
              </div>
            </div>
          </div>

          {error && <div className="form-message error">{error}</div>}
          {success && <div className="form-message success">{success}</div>}

          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={resetForm}>
              Clear
            </button>
            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Creating..." : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

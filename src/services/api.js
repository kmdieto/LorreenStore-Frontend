const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const normalizeProduct = (product = {}) => {
  const images = Array.isArray(product.images) ? product.images : [];
  const categoryName =
    typeof product.category === "string"
      ? product.category
      : product.category?.name || "Uncategorized";

  return {
    ...product,
    id: product.id,
    name: product.name || "Unnamed Product",
    description: product.description || "",
    price: Number(product.price || 0),
    categoryName,
    image:
      product.image ||
      product.image_url ||
      images[0]?.image_url ||
      images[0]?.image ||
      "/images/lorreen-hero-muse.png",
    images,
  };
};

async function request(path, options = {}) {
  const response = await fetch(`${API_URL.replace(/\/+$/, "")}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message = data?.detail || data?.error || `Request failed: ${response.status}`;
    throw new Error(message);
  }

  return { data, status: response.status };
}

function queryString(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, String(value));
    }
  });
  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

function normalizeProductList(result) {
  const list = Array.isArray(result.data) ? result.data : result.data?.results || [];
  return { ...result, data: list.map(normalizeProduct) };
}

export const categoryAPI = {
  getAll: () => request("/api/categories/"),
};

export const productAPI = {
  getAll: async (params = {}) => {
    const result = await request(`/api/products/${queryString(params)}`);
    return normalizeProductList(result);
  },
  getById: async (id) => {
    const result = await request(`/api/products/${id}/`);
    return { ...result, data: normalizeProduct(result.data) };
  },
  getByCategory: (category, params = {}) => productAPI.getAll({ ...params, category }),
  search: (search, params = {}) => productAPI.getAll({ ...params, search }),
};

export const orderAPI = {
  create: (payload) => request("/api/orders/", { method: "POST", body: JSON.stringify(payload) }),
  getById: (id) => request(`/api/orders/${id}/`),
};

export const cartAPI = {
  addToCart: (productId, quantity = 1) =>
    request("/api/cart/", {
      method: "POST",
      body: JSON.stringify({ product_id: productId, quantity }),
    }),
};

export { API_URL };

import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./pages/Header.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductDetail from "./pages/productdetail.jsx";
import CartPage from "./pages/cartPage.jsx";
import PaymentPage from "./pages/PaymentPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import MyAccountPage from "./pages/MyAccountPage.jsx";
import AboutPage from "./pages/About.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import OrderTrackingPage from "./pages/OrderTrackingPage.jsx";
import SearchResultsPage from "./pages/SearchResultsPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import AddProductPage from "./pages/AddProductPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import { ThemeProvider } from "./context/ThemeContext.jsx";
import { CartProvider } from "./context/cartContext.jsx";

import "./App.css";

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Header />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<PaymentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<MyAccountPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/tracking" element={<OrderTrackingPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/categories" element={<CategoryPage />} />
          <Route path="/admin/products/new" element={<AddProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

      </CartProvider>
    </ThemeProvider>
  );
}

console.log("API URL:", import.meta.env.VITE_API_URL);
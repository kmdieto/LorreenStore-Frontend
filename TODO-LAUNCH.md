# Lorreen Store: Mockup to Live Site Checklist

This checklist is based on the current React/Vite storefront and the Django project found at `../Lorreen-Store_Backend`. The Django project is accessible from this desktop. I reviewed its routes and models; I have not changed the backend.

## 1. Connect the storefront to Django

- [ ] Set `VITE_API_URL` for local development and the production API host. The frontend currently defaults to `http://127.0.0.1:8000` in `src/services/api.js`.
- [ ] Run the React app and Django API together; confirm product and category lists load from Django rather than sample fallback data.
- [ ] Verify product image URLs and media hosting in development and production.
- [ ] Check request/response shapes for product details, order creation, and cart operations against the frontend expectations.
- [ ] Decide whether the cart is browser-local or Django session based. The backend has session cart endpoints; the frontend request helper currently does not set `credentials: "include"`, which session carts need across origins.
- [ ] Test CORS and CSRF settings using the actual deployed frontend and API domains.

## 2. Finish the customer shopping flow

- [ ] Confirm category, price, sort, search, and product detail views work with real database records.
- [ ] Make wishlist, quantity controls, and pagination either fully functional or remove/label controls that are currently visual only.
- [ ] Ensure cart updates, refresh persistence, stock limits, and empty-cart states behave correctly.
- [ ] Complete checkout form validation and create orders from the cart.
- [ ] Add a real payment provider and verify payment server-side before marking an order paid. Do not store card details in the app.
- [ ] Show order confirmation and provide a reliable order lookup/tracking flow.

## 3. Prepare the Django backend for real use

- [ ] Review order creation and stock handling: validate stock, prevent overselling, and update inventory safely.
- [ ] Add customer identity/ownership rules so order details cannot be accessed by guessing an order ID.
- [ ] Decide how customer accounts and authentication work; the current API routes do not expose a complete customer account flow.
- [ ] Restrict product/category creation and image uploads to authorized staff. The current list/create API views should be checked for permissions before public deployment.
- [ ] Add API validation, useful error responses, and limits for uploaded images and quantities.
- [ ] Use a production database, migrations, backups, and a safe process for loading real products.
- [ ] Keep Django secret keys, database credentials, and payment secrets in deployment environment variables.
- [ ] Confirm production `DEBUG`, `ALLOWED_HOSTS`, HTTPS cookies, CSRF trusted origins, static files, and media storage are configured for the chosen host.

## 4. Launch readiness

- [ ] Replace demo/sample product photos and content with approved store products, prices, descriptions, and policies.
- [ ] Check the site on phone, tablet, and desktop; verify keyboard navigation, labels, contrast, and image alt text.
- [ ] Add shipping, returns, privacy, terms, and contact information.
- [ ] Configure the production frontend/API domains, HTTPS, and a friendly error/maintenance page.
- [ ] Run a full shopper walkthrough: browse → add to cart → checkout/payment → confirmation → order lookup.
- [ ] Check logs and backup/restore steps so problems after launch can be spotted and fixed.

## Current implementation notes

- The React app already calls Django product, category, cart, and order endpoints through `src/services/api.js`.
- The Django backend has product/category/image, session cart, and order endpoints, plus models for products, stock, orders, and order items.
- The backend project is in the sibling desktop folder `Lorreen-Store_Backend`; it is outside this frontend workspace, so this checklist records findings without editing it.
- Payment, customer account APIs, and order ownership were not evident in the routes/models reviewed and should be treated as open work until confirmed.

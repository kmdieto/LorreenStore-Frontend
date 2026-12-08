# Product and category read API

Base URL: `VITE_API_URL` (defaults to `http://127.0.0.1:8000` in development)

## Products

`GET /api/products/` returns a JSON array of product records. Query parameters can be combined:

| Parameter | Meaning | Example |
| --- | --- | --- |
| `category` | Category numeric ID or exact category name, case insensitive | `category=3` or `category=Bags%20%26%20Accessories` |
| `search` | Case-insensitive match against product name, description, or category name | `search=leather` |
| `min_price` | Inclusive minimum price | `min_price=20` |
| `max_price` | Inclusive maximum price | `max_price=150.00` |
| `ordering` | `id`, `-id`, `name`, `-name`, `price`, or `-price` | `ordering=price` |

Example: `/api/products/?category=3&search=bag&max_price=120&ordering=price`

Invalid price values or unsupported ordering return HTTP 400 with a field error. An unknown category returns an empty array.

Product records retain the existing response shape: `id`, `name`, `description`, `price` (decimal string), `category` (category object), `stock`, and `images` (with image URLs). No pagination is added yet, so the existing frontend continues to receive a plain array.

## Categories

`GET /api/categories/` returns the existing category list with each category's `id`, `name`, and up to ten simple product summaries.

## Frontend client

`productAPI.getAll({ category, search, min_price, max_price, ordering })` builds a safely encoded query string. `productAPI.getByCategory(category, options)` and `productAPI.search(search, options)` are convenience methods. These methods are in `src/services/api.js`.

The products page currently downloads the product list and applies its controls in the browser. Switching those controls to server-side requests is a follow-up step; it should use category IDs/names from `/api/categories/` and send the supported query parameters above.

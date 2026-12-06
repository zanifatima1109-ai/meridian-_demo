# Forme — modern clothing store

A responsive clothing storefront built with HTML, CSS and JavaScript, with an Express and MongoDB product catalogue. The demo includes category filters, product search, size selection, a persistent browser shopping bag and a newsletter form.

## Step by step: run it locally

### 1. Install the tools

- Install Node.js 18 or newer from [nodejs.org](https://nodejs.org/).
- Create a free MongoDB Atlas cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas), or install MongoDB locally.

### 2. Prepare MongoDB

For Atlas, create a database user, allow your current IP in **Network Access**, then choose **Connect → Drivers → Node.js** and copy the connection string. Replace its username and password and add `/forme` before the query string, for example:

```text
mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/forme?retryWrites=true&w=majority
```

For a local MongoDB server, use:

```text
mongodb://127.0.0.1:27017/forme
```

### 3. Add your private settings

From the `meridian` project folder, copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `.env` to your connection string. Keep `.env` private; never publish it or commit it to source control.

### 4. Install packages and add sample products

```powershell
npm install
npm run seed
```

The seed command replaces the `products` collection with eight sample products.

### 5. Start the website

```powershell
npm start
```

Open [http://localhost:3000](http://localhost:3000). Add an item to the bag, refresh the page to see the bag persist, and check product records in Atlas under **Database → Browse Collections → forme → products**.

## How the app works

```text
Browser → Express API (/api/products) → Mongoose Product model → MongoDB
```

- `models/Product.js` defines the product document and its validation.
- `routes/api.js` serves the product catalogue from `GET /api/products`.
- `seed.js` adds the sample clothing catalogue to MongoDB.
- `public/index.html`, `public/css/style.css` and `public/js/main.js` render the storefront and shopping bag.
- Newsletter submissions continue to use `POST /api/subscribe` and are stored in MongoDB.

Product data lives in MongoDB. The demo shopping bag lives in the shopper's browser using `localStorage`; no payment or order is submitted. Before taking real orders, connect a payment provider, validate stock and prices on the server, and add an order model and checkout endpoint.

## Customize the store

1. Edit the sample product objects in `seed.js` and run `npm run seed` to replace the product collection.
2. Set product images to your own licensed image URLs. Images currently use Unsplash URLs.
3. Change the store name, copy and navigation in `public/index.html`.
4. Adjust colors, typography and responsive layouts in `public/css/style.css`.
5. Add a secure checkout and order management flow before accepting payments.

## Deploy

Deploy the Node app to a service that supports Express (for example Render or Railway). Set `MONGODB_URI` in the host's environment settings, allow the host to connect in Atlas Network Access, and enable HTTPS. Do not upload `.env` or expose database credentials in browser code.

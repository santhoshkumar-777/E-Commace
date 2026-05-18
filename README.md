# 🛍️ Aura Premium E-Commerce

Welcome to **Aura**, a state-of-the-art, futuristic, and premium frontend-only e-commerce web application built using **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 📂 Project Directory Structure

Here is the clean and structured organization of all folders and files in this repository:

```bash
e-commace/
├── 📁 public/                 # Static assets (favicons, SVG logos, etc.)
├── 📁 src/
│   ├── 📁 animations/         # Framer motion transition configs & helper animations
│   ├── 📁 assets/             # Global media files, styling images
│   ├── 📁 components/         # Reusable UI elements
│   │   ├── 📁 common/         # Global widgets like ChatWidget, BackToTop, Toast providers
│   │   ├── 📁 home/           # Home-page specific components (Hero section, Features card)
│   │   ├── 📁 layout/         # Core layout wrappers (Navbar, Footer)
│   │   └── 📁 product/        # Product-related UI cards (ProductCard, Grid views)
│   ├── 📁 context/            # React Context API for global state (Cart, Wishlist, Theme)
│   ├── 📁 data/               # Static mock databases (products.js)
│   ├── 📁 layouts/            # Page layouts containing persistent Nav and Footer
│   ├── 📁 pages/              # Individual route pages
│   │   ├── Home.jsx           # Landpage with hero, trending section, marketing banners
│   │   ├── Products.jsx       # Catalogue page with search, sorting, and price range filters
│   │   ├── ProductDetails.jsx # Detailed product page, specifications, quantity selector, related items
│   │   ├── Cart.jsx           # Shopping Cart page showing prices, discounts, subtotal summaries
│   │   ├── Wishlist.jsx       # Saved favorites list
│   │   ├── Checkout.jsx       # Beautiful checkout billing & shipping multi-step form
│   │   ├── Profile.jsx        # Customer account dashboard, order history
│   │   ├── Login.jsx          # Elegant tech-styled sign-in portal
│   │   ├── Signup.jsx         # Sign-up interface
│   │   └── NotFound.jsx       # Interactive 404 page
│   ├── 📁 routes/             # Client-side route declarations (AppRoutes.jsx)
│   ├── App.css                # Global App-wide overrides
│   ├── App.jsx                # Main App component wrapping the router context
│   ├── index.css              # Styling Entrypoint (Tailwind configuration, Glassmorphism classes)
│   └── main.jsx               # React DOM render entry point
├── index.html                 # Main single page application HTML entry
├── vite.config.js             # Vite compiler & deployment configurations
├── package.json               # Project manifest, scripts, and package dependencies
└── README.md                  # Project documentation
```

---

## ⚡ Which File Does What?

### 🌟 Core Configurations
*   **`vite.config.js`**: Handles compiler configurations. Modified with `base: './'` to allow relative asset linking for perfect deployment on GitHub subfolders.
*   **`src/App.jsx`**: Main router container. Switched to `HashRouter` to prevent sub-routing `404 Not Found` reloads on static servers (like GitHub Pages).

### 🏷️ Product Catalog
*   **`src/data/products.js`**: The central product database. Holds 16 ultra-modern tech & lifestyle products curated with beautiful, live Unsplash image links.

### 🎨 Visual Layout & Branding
*   **`src/components/layout/Navbar.jsx`** & **`Footer.jsx`**: Global persistent headers and footers using **"Aura"** branding.
*   **`src/components/home/Hero.jsx`**: Intro banner featuring a sleek cyberpunk-style AMOLED watch image with dynamic spatial floating badges.

---

## 🚀 How to Put This on GitHub & Deploy Live!

Since this is a fully static frontend React application, **GitHub Pages** is a perfect and free hosting option! Follow these simple steps to deploy your site live:

### 📥 Step 1: Create a GitHub Repository
1.  Go to [github.com](https://github.com) and click **New Repository**.
2.  Name your repository (e.g., `e-commerce` or `aura-store`).
3.  Set it to **Public**, and leave all checkboxes (README, Gitignore) **UNCHECKED**. Click **Create Repository**.

### 💻 Step 2: Push your code to GitHub
Open your terminal inside this folder and run the following commands (replace `YOUR_USERNAME` and `REPO_NAME` with your actual GitHub username and repository name):

```bash
# Initialize git repository
git init

# Add all files to stage
git add .

# Create your first commit
git commit -m "feat: setup aura premium e-commerce with correct images and base hosting configs"

# Rename branch to main
git branch -M main

# Link to your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Force push/upload your code
git push -u origin main --force
```

---

### 🌐 Step 3: Hosting / Deploying Live

You have two excellent options to deploy this live:

#### Option A: GitHub Pages (Automatic)
The easiest way is to use **GitHub Pages** which will update automatically every time you push code:

1.  In your terminal, install the `gh-pages` deployment tool:
    ```bash
    npm install gh-pages --save-dev
    ```
2.  Open your `package.json` file and add these two scripts to the `"scripts"` section:
    ```json
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
    ```
3.  Deploy your app with a single command:
    ```bash
    npm run deploy
    ```
    *This will compile your application and push the built `dist` folder into a special `gh-pages` branch on GitHub automatically.*
4.  Go to your GitHub Repository -> **Settings** -> **Pages**.
5.  Under **Build and deployment** -> **Source**, make sure it is set to **Deploy from a branch**.
6.  Under **Branch**, select **`gh-pages`** and `/root` directory, then click **Save**.
7.  Wait 1-2 minutes, and your site will be live at:
    `https://YOUR_USERNAME.github.io/REPO_NAME/`

#### Option B: Vercel / Netlify (Zero Configuration - Recommended)
If you want a modern serverless deployment, **Vercel** or **Netlify** are extremely fast:
1.  Go to [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com) and log in using your GitHub account.
2.  Click **Add New** -> **Project**.
3.  Import your GitHub repository (`REPO_NAME`).
4.  Vercel / Netlify will automatically detect **Vite** as your build tool. Leave all settings at default!
5.  Click **Deploy**.
6.  Your site will be live instantly with a free `.vercel.app` or `.netlify.app` custom URL!

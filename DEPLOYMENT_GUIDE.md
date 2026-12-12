# Student Mart — Elaborated Deployment Guide (MongoDB Atlas + Render + Vercel)

This project is a full-stack **MERN (MongoDB, Express, React, Node)** application featuring:
1. **Portal Selection Entry** (`/`): Choose between Student Storefront and Admin Operations Portal.
2. **Student Portal** (`/store`, `/products`, `/cart`, `/checkout`, `/orders`, `/account`): Category-sorted catalog, cart, saved credit/debit cards, profile & password settings, and authenticated routes.
3. **Admin Portal** (`/admin/login`, `/admin`, `/admin/add-product`, `/admin/products`, `/admin/orders`, `/admin/students`): Product CRUD, campus order fulfillment, and customer account management.

---

## Architecture Overview

```
  +-------------------+      HTTPS / REST API (JWT)      +---------------------+
  |      Vercel       |  ==============================> |       Render        |
  |  (React Frontend) |  <============================== | (Node/Express API)  |
  +-------------------+        CORS & JSON Responses     +---------------------+
                                                                    |
                                                                    | Mongoose TLS
                                                                    v
                                                         +---------------------+
                                                         |    MongoDB Atlas    |
                                                         |   (student_mart)    |
                                                         +---------------------+
```

---

## Phase 1: Set Up Cloud Database on MongoDB Atlas

1. **Create Account & Cluster**:
   - Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) and sign in.
   - Click **Create** -> Choose **M0 Free** tier -> Select a cloud provider (AWS) and nearest region (e.g., Mumbai `ap-south-1` if in India) -> Click **Create Deployment**.
2. **Create Database User**:
   - Go to **Security -> Database Access** -> **Add New Database User**.
   - Choose **Password** authentication.
   - Enter a username (e.g., `studentmart_admin`) and a strong alphanumeric password (avoid `@`, `#`, `$`, `/` in the password so URL encoding isn't needed).
   - Under **Database User Privileges**, choose **Read and write to any database** -> Click **Add User**.
3. **Allow Render IP Access (Crucial Step!)**:
   - Go to **Security -> Network Access** -> **Add IP Address**.
   - Click **Allow Access from Anywhere** (`0.0.0.0/0`) -> Click **Confirm**.
   *(Why? Render free web services use dynamic outbound IPs, so Atlas will reject connections unless `0.0.0.0/0` is allowed.)*
4. **Get Your Connection String**:
   - Go to **Database -> Clusters** -> Click **Connect** -> **Drivers** (Node.js).
   - Copy the SRV connection string:
     `mongodb+srv://studentmart_admin:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   - Replace `<db_password>` with your actual password AND add `/student_mart` right before the `?`:
     ```text
     mongodb+srv://studentmart_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/student_mart?retryWrites=true&w=majority
     ```

---

## Phase 2: Push Latest Code to GitHub

From your project root (`E:\Programs\React Lab`), commit and push all latest changes to your GitHub repo (`origin/main`):
```bash
git add .
git commit -m "Prepare Student Mart for MongoDB Atlas, Render, and Vercel deployment"
git push origin main
```

---

## Phase 3: Deploy Backend on Render

1. Log in to [https://render.com](https://render.com) with your GitHub account.
2. Click **New +** -> **Web Service**.
3. Connect your repository (`1AT24CS164-Student-Mart`).
4. Fill in the exact configuration:
   - **Name**: `student-mart-api`
   - **Region**: Same or close to your Atlas cluster (e.g., Singapore)
   - **Branch**: `main`
   - **Root Directory**: `backend` *(Important: must be `backend`)*
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free`
5. Scroll down to **Environment Variables** and add:
   | Key | Value |
   | :--- | :--- |
   | `NODE_ENV` | `production` |
   | `MONGO_URI` | `mongodb+srv://studentmart_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/student_mart?retryWrites=true&w=majority` |
   | `JWT_SECRET` | Any long random secret (e.g., `student_mart_prod_secret_key_9482`) |
   | `CLIENT_URL` | `http://localhost:5173` *(we will update this to your Vercel URL in Phase 5)* |
   | `ADMIN_EMAIL` | `admin@campus.edu` |
   | `ADMIN_PASSWORD` | `admin123` *(or a custom password of your choice)* |
6. Click **Deploy Web Service**.
7. Watch the Render logs:
   - You should see `[MongoDB Connected] Mode: Cloud (MongoDB Atlas) | DB: student_mart`.
   - On first boot against a fresh Atlas database, the backend **automatically seeds** all `16` stationery products, the default Admin account (`admin@campus.edu`), and the Demo Student account (`student@campus.edu`).
8. Copy your Render URL (e.g., `https://student-mart-api.onrender.com`) and test `https://student-mart-api.onrender.com/api/health` in your browser. It should show `"status": "online"` and `"database.status": "Connected"`.

---

## Phase 4: Deploy Frontend on Vercel

1. Log in to [https://vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New...** -> **Project**.
3. Import your repository (`1AT24CS164-Student-Mart`).
4. Configure Project Settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click **Edit** and select `Frontend` *(Important: capital `F` matching the folder name)*
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Open **Environment Variables** and add:
   | Key | Value |
   | :--- | :--- |
   | `VITE_API_BASE_URL` | `https://student-mart-api.onrender.com/api` *(use your exact Render URL + `/api`)* |
6. Click **Deploy**.
   *(SPA routing for `/store`, `/products`, `/account`, `/admin`, etc. is already configured via `Frontend/vercel.json`.)*
7. Once deployed, copy your live Vercel URL (e.g., `https://student-mart.vercel.app`).

---

## Phase 5: Link Vercel URL Back to Render & Verify Live

1. Go back to **Render Dashboard -> `student-mart-api` -> Environment**.
2. Update `CLIENT_URL` from `http://localhost:5173` to your live Vercel URL (e.g., `https://student-mart.vercel.app` — no trailing slash).
3. Save changes (Render will redeploy automatically in ~30 seconds).
4. Open your live Vercel URL and test:
   - **Portal Selection Screen (`/`)**: Choose **Student Storefront** or **Admin Portal**.
   - **Student Portal (`/store`, `/products`, `/cart`, `/checkout`, `/account`)**: Sign in (`student@campus.edu` / `password123`), place a test order, save a card, and confirm it persists.
   - **Admin Portal (`/admin/login`)**: Sign in (`admin@campus.edu` / `admin123`), add a product, and verify it appears live in the Student Store and in **MongoDB Atlas -> Browse Collections**.

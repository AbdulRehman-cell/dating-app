# Production Deployment Guide

Deploy your Dating App globally to **Render** in under 5 minutes.

---

## Prerequisites
1. A **GitHub** account containing this repository.
2. A **MongoDB Atlas** connection string (free tier is perfect).
3. A free **Render** account.

---

## Quick-Deploy Steps

### Step 1: Connect Code to Render
1. Go to your [Render Dashboard](https://dashboard.render.com/) and click **New +** -> **Blueprint**.
2. Connect your GitHub repository.
3. Render will scan `render.yaml` and configure:
   * **dating-app-api** (NodeJS Backend)
   * **dating-app-client** (Static Site Frontend)
4. Click **Approve**.

### Step 2: Configure Environment Variables
1. While setting up, or under the **dating-app-api** dashboard settings:
   * Go to **Environment** -> **Add Environment Variable**.
   * Add `MONGODB_URI`: paste your production Mongo Connection String.
2. In the **dating-app-client** dashboard settings:
   * Add `VITE_API_URL`: Set this to your actual Render API URL (e.g., `https://dating-app-api.onrender.com`).
3. Deploy changes!

### Step 3: Configure CI/CD Deploy hooks (Optional)
To enable automated deployments on every `git push`:
1. In Render, go to your services, copy the **Deploy Hook URL** for both frontend and backend.
2. In your GitHub Repository, navigate to **Settings** -> **Secrets and variables** -> **Actions**.
3. Create secrets with names:
   - `RENDER_BACKEND_DEPLOY_HOOK`
   - `RENDER_FRONTEND_DEPLOY_HOOK`
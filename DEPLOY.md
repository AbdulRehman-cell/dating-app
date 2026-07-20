# 🚀 5-Minute Production Deployment Guide

Follow these simple steps to deploy your Dating App to production using **Render** and **Docker**.

## Prerequisites
1. A GitHub account with this repository pushed.
2. A free [Render Account](https://render.com).
3. (Optional) A free [MongoDB Atlas Database Cluster](https://www.mongodb.com/products/platform/atlas-database) (Highly recommended for simple production setups).

---

## ⚡ Option A: Auto-Deploy to Render via Blueprints (Recommended)

1. **Log in** to your [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** and select **Blueprint**.
3. Connect your GitHub Repository.
4. Render will read your `render.yaml` file automatically:
   - It will provision your **Web Service** using the optimized production `Dockerfile`.
   - It will provision an internal private **MongoDB** instance with persistent storage volumes.
5. Click **Approve** to deploy.

---

## ⚡ Option B: Standard Render Web Service Setup

If you prefer to use MongoDB Atlas (Cloud Database) instead of self-hosting the database container:

1. Click **New +** -> **Web Service**.
2. Connect your GitHub repository.
3. Configure the following fields:
   - **Runtime**: `Docker`
   - **Branch**: `main` (or your default branch)
4. Add the following **Environment Variables** in the configuration page:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `MONGO_URI`: `your-mongodb-atlas-uri-here`
   - `CORS_ORIGIN`: `your-render-deployment-url`
5. Click **Deploy Web Service**.

---

## 🤖 Enable GitHub Actions (Continuous Deployment)

Every time you push code to `main`, GitHub Actions will test, build, and trigger a deployment in Render instantly.

1. Go to your **Render Dashboard** -> Select your Web Service -> Scroll to **Deploy Hook**.
2. Copy the **Deploy Hook URL**.
3. Go to your GitHub repository -> **Settings** -> **Secrets and variables** -> **Actions**.
4. Click **New repository secret**:
   - **Name**: `RENDER_DEPLOY_HOOK_URL`
   - **Value**: paste the copied Deploy Hook URL.
5. Click **Add Secret**. Done!

---

## 💻 Local Quickstart (Development)

Run the entire application stack locally using Docker Compose:

```bash
# 1. Build and start services in the background
docker-compose up -d --build

# 2. View logs to ensure services started healthy
docker-compose logs -f

# 3. Stop the services
docker-compose down
```
Your app will be accessible locally at `http://localhost:10000`.
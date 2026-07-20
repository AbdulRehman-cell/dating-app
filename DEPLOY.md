# 🚀 5-Minute Deployment Guide

Follow these simple steps to deploy your Dating App live on **Render**.

---

## 🛠️ Step 1: Push Code to GitHub
Ensure all code and deployment files are pushed to your GitHub Repository:
```bash
git add .
git commit -m "chore: configuration files for production render deployment"
git push origin main
```

---

## ☁️ Step 2: Deploy to Render

1. Log into [Render](https://render.com).
2. Click **New +** on the top right and select **Blueprint**.
3. Connect your GitHub repository containing this project.
4. Render will read the `render.yaml` configuration file automatically.
5. Click **Approve** to initiate database provisioning and build the Docker Web service.

---

## 🔐 Step 3: Configure Env Variables (Post-Deploy)
Once Render assigns your active endpoint domain, update your Environment Variable config in the Render dashboard:
1. Navigate to **Dating App Web Service** -> **Environment**.
2. Update `CORS_ORIGIN` with your live frontend URL.
3. Save changes. Render will automatically redeploy.

**You're Live! 🎉**
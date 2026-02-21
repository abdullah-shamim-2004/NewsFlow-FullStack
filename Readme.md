# 📰 NewsFlow – Full-Stack News Ingestion & Filtering Dashboard

A production-style full-stack news aggregation system that automatically ingests industry news using a scheduled cron job and provides a powerful multi-filter dashboard for users.

---

## 🚀 Live Demo
[LiveLink](https://news-flow-get-your-news.netlify.app/)
[Frontend](https://github.com/abdullah-shamim-2004/NewsFlow)  
[Backend](https://github.com/abdullah-shamim-2004/my-express-backend)

---

## 🏗 System Architecture

NewsData.io API  
↓  
Cron Scheduler (Every 6 Hours)  
↓  
Express Backend  
↓  
MongoDB Database  
↓  
REST API (/api/news)  
↓  
React Frontend Dashboard  

---

## 🛠 Tech Stack

### Frontend
- React
- Axios
- Vite
- CSS / Tailwind (if used)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- node-cron
- Axios

### Database
- MongoDB Atlas

### External API
- NewsData.io

---

## ✨ Features

### 🔄 Automated News Ingestion
- Cron job runs every 6 hours
- Fetches latest news from NewsData.io
- Normalizes response data
- Uses MongoDB upsert to prevent duplicates

### 🧠 Dynamic AND-Based Filtering
Users can filter news by:

- Date Range
- Author
- Language
- Country
- Category (multi-select)
- Content Type

All filters apply using AND logic.

### 📄 Clean UI Dashboard
- Article list/grid view
- Pagination
- Loading & empty states
- Responsive design

---

## 📂 Project Structure

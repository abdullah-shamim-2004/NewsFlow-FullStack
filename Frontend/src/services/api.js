import axios from "axios";

const API = axios.create({
  baseURL: "https://newsflow-backend-brown.vercel.app/api",
});

export const fetchAllNews = (params) => API.get("/news", { params });

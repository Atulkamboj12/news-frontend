import axios from "axios";

const BASE_URL = "https://news-backend-kbod.onrender.com/api/news";

export const fetchNews = (params = {}) => {
  return axios.get(BASE_URL, { params });
};
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/news";

export const fetchNews = (params = {}) => {
  return axios.get(BASE_URL, { params });
};
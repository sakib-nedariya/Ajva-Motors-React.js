// src/utils/axiosInstant.js
import axios from "axios";

const URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

const axiosInstant = axios.create({
    baseURL: URL,
    headers: {
        "x-api-key": API_KEY,
    },
});


export default axiosInstant;

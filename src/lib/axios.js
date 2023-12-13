import axios from "axios";

export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const API_BASE_URL = `${BASE_URL}`;

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type" : "application/json"
    }
});

export default axiosInstance;
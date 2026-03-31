import axios from 'axios';

const apiUrl = import.meta.env.VITE_BASE_URL;

export const adminAPI = axios.create({
    baseURL: apiUrl,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
})

adminAPI.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401
            && window.location.pathname.startsWith('/admin') 
            && window.location.pathname !== '/admin') {

        // admin not logged and can't access secure routes starts with '/admin'
            window.location.href = "/admin"
        }
        return Promise.reject(error)
    }
)

export const api = axios.create({
    baseURL: apiUrl,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
})
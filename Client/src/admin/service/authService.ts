
import type { loginType } from "../../admin/auth/schema/loginSchema";
import { adminAPI } from "../api";

const login = async (credentials: loginType) => {

    const response = await adminAPI.post('/auth/login', credentials)
    return response.data;
}

const checkLoggedIn = async () => {
    const response = await adminAPI.get('/auth/isLoggedIn');
    
    return response.data.role;
}

const logOut = async () => {
    await adminAPI.post("/auth/logout");
}


export const authService = { login, checkLoggedIn, logOut };

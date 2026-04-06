import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "/api/blockchain";
const API = axios.create({
  baseURL: API_BASE_URL
});

// API Endpoints
export const registerIdentity = (identityData) => API.post("/register", identityData);
export const verifyIdentity = (id) => API.get(`/verify/${id}`);
export const getChain = () => API.get("/chain");
export const getIdentities = () => API.get("/identities");

export default API;

import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api/blockchain"
});

// API Endpoints
export const registerIdentity = (identityData) => API.post("/register", identityData);
export const verifyIdentity = (id) => API.get(`/verify/${id}`);
export const getChain = () => API.get("/chain");
export const getIdentities = () => API.get("/identities");

export default API;
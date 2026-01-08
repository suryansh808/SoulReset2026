import api from "./apiConfig";

export const createEnquiry = (payload) =>  api.post("/contact-us", payload);
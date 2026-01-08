import api from "./apiConfig";

/**
 * Create Razorpay Order
 */
export const createOrder = (amount) => {
  return api.post("/booking/create-order", { amount });
};

/**
 * Verify Razorpay Payment
 */
export const verifyOrder = (payload) => {
  return api.post("/booking/verify-payment", payload);
};

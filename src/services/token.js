export const getToken = () => {
  return localStorage.getItem("shopToken");
};

export const setToken = (token) => {
  localStorage.setItem("shopToken", token);
};

export const getRefreshToken = () => {
  return localStorage.getItem("shopRefreshToken");
};

export const setRefreshToken = (token) => {
  localStorage.setItem("shopRefreshToken", token);
};

export const clearTokens = () => {
  localStorage.removeItem("shopToken");
  localStorage.removeItem("shopRefreshToken");
};

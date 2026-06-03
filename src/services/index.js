import { baseUrl } from "./config";
import { getToken, setToken, getRefreshToken, clearTokens } from "./token";

// Token refresh va retry mexanizmi
const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    clearTokens();
    window.location.href = "/login";
    return null;
  }

  try {
    const response = await fetch(`${baseUrl}user/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: refreshToken }),
    });

    if (!response.ok) {
      clearTokens();
      window.location.href = "/login";
      return null;
    }

    const data = await response.json();
    if (data.access) {
      setToken(data.access);
      return data.access;
    } else {
      clearTokens();
      window.location.href = "/login";
      return null;
    }
  } catch {
    clearTokens();
    window.location.href = "/login";
    return null;
  }
};

// Authenticated fetch - tokenni avtomatik yangilaydi
const authFetch = async (url, options = {}) => {
  const token = getToken();
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(url, { ...options, headers });

  // 401 bo'lsa - token yangilab qayta urinib ko'rish
  if (response.status === 401) {
    const newToken = await refreshAccessToken();
    if (!newToken) return response;

    headers.set("Authorization", `Bearer ${newToken}`);
    return fetch(url, { ...options, headers });
  }

  return response;
};

export const getCategory = () => {
  return fetch(`${baseUrl}product/categories/`, { method: "GET", redirect: "follow" })
    .then((res) => res.json())
    .catch((err) => { console.error(err); return []; });
};

export const getProduct = () => {
  const headers = new Headers();
  const token = getToken();
  if (token) headers.append("Authorization", `Bearer ${token}`);

  return fetch(`${baseUrl}product/list/`, { method: "GET", headers, redirect: "follow" })
    .then((res) => res.json())
    .then((result) => result)
    .catch((err) => { console.error(err); return []; });
};

export const registerFunction = (name, email, password) => {
  const headers = new Headers();
  headers.append("Content-Type", "application/json");

  const body = JSON.stringify({
    first_name: name,
    email_or_phone: email,
    password: password,
  });

  return fetch(`${baseUrl}user/register/`, {
    method: "POST",
    headers,
    body,
    redirect: "follow",
  })
    .then((res) => res.json())
    .catch((err) => err);
};

export const loginFunction = (email, password) => {
  const headers = new Headers();
  headers.append("Content-Type", "application/json");

  const body = JSON.stringify({ email_or_phone: email, password });

  return fetch(`${baseUrl}user/token/`, {
    method: "POST",
    headers,
    body,
    redirect: "follow",
  })
    .then((res) => res.json())
    .catch((err) => err);
};

export const userDetail = () => {
  return authFetch(`${baseUrl}user/detail/`, { method: "GET", redirect: "follow" })
    .then((res) => {
      if (!res.ok) return null;
      return res.json();
    })
    .catch((err) => { console.error(err); return null; });
};

export const userUpdate = (email, firstName, lastName, address, phone, password) => {
  const headers = new Headers();
  headers.append("Content-Type", "application/json");

  const body = JSON.stringify({
    first_name: firstName,
    last_name: lastName,
    email: email,
    phone: phone,
    address: address,
    ...(password ? { password } : {}),
  });

  return authFetch(`${baseUrl}user/update-profile/`, {
    method: "PUT",
    headers,
    body,
    redirect: "follow",
  })
    .then((res) => {
      if (res.status === 200) return res.json().catch(() => ({ success: true }));
      return res.json().then((data) => ({ ...data, _status: res.status }));
    })
    .catch((err) => { console.error(err); return { error: "Network error" }; });
};

export const addToWishlist = (id) => {
  return authFetch(`${baseUrl}action/add-to-wishlist/?product_id=${id}`, {
    method: "POST",
    redirect: "follow",
  })
    .then((res) => res.json())
    .catch((err) => err);
};

export const delToWishlist = (id) => {
  return authFetch(`${baseUrl}action/remove-from-wishlist/?product_id=${id}`, {
    method: "DELETE",
    redirect: "follow",
  })
    .then((res) => res.text())
    .catch((err) => err);
};

export const productDetail = (id) => {
  return fetch(`${baseUrl}product/detail/?product_id=${id}`, {
    method: "GET",
    redirect: "follow",
  })
    .then((res) => res.json())
    .catch((err) => err);
};

export const addToCart = (productId, quantity, properties) => {
  const headers = new Headers();
  headers.append("Content-Type", "application/json");

  const body = JSON.stringify({ product_id: productId, quantity, properties });

  return authFetch(`${baseUrl}order/add-to-cart/`, {
    method: "POST",
    headers,
    body,
    redirect: "follow",
  })
    .then((res) => res.json())
    .catch((err) => err);
};

export const getCartItems = () => {
  return authFetch(`${baseUrl}order/cart-items/`, {
    method: "GET",
    redirect: "follow",
  })
    .then((res) => {
      if (!res.ok) return { cart_items: [] };
      return res.json();
    })
    .catch((err) => { console.error(err); return { cart_items: [] }; });
};

export const removeFromCart = (cartItemId) => {
  return authFetch(`${baseUrl}order/remove-from-cart?cart_item_id=${cartItemId}`, {
    method: "DELETE",
    redirect: "follow",
  })
    .then((res) => {
      if (res.status === 204 || res.status === 200) return { success: true };
      return res.text().then((text) => ({ success: text.trim() === "" || res.ok, text }));
    })
    .catch((err) => { console.error(err); return { success: false }; });
};

const TOKEN_KEY = "accessToken";

export const getAccessToken = () => localStorage.getItem(TOKEN_KEY)?.trim() || null;
export const setAccessToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearAccessToken = () => localStorage.removeItem(TOKEN_KEY);
export const isLoggedIn = () => !!getAccessToken();

// fetch headers에 펼쳐서 사용: headers: { "Content-Type": "application/json", ...authHeaders() }
export const authHeaders = () => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

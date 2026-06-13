const getApiBaseUrl = (): string => {
  const { hostname } = window.location;
  // If we're on localhost, use localhost:5000
  // If we're on an IP address (like 10.180.151.31), use that IP:5000
  return `http://${hostname}:5000/api`;
};

export const API_BASE_URL: string = getApiBaseUrl();

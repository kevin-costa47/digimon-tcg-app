import axios from "axios";

export const httpClient = axios.create({
  baseURL: "https://digimoncard.io/api-public",
});

export const digimonApi = axios.create({
  baseURL: import.meta.env.VITE_HOST_URL as string,
});

export default httpClient;

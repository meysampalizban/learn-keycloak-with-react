import axios from "axios";
import { User } from "oidc-client-ts";

export const api = axios.create({
  baseURL: "https://your-api-domain.com",
});

export const attachToken = (user: User | null) => {
  if (user?.access_token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${user.access_token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

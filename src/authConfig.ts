import { WebStorageStateStore } from "oidc-client-ts";

export const oidcConfig = {
  authority: "http://localhost:8080/realms/master",
  client_id: "learnkeycloak",
  redirect_uri: wgit ,
  response_type: "code",
  scope: "openid profile email",
  post_logout_redirect_uri: window.location.origin,
  userStore: new WebStorageStateStore({ store: window.localStorage }),
};

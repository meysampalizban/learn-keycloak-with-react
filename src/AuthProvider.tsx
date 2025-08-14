import { AuthProvider as OidcAuthProvider } from "react-oidc-context";
import { oidcConfig } from "./authConfig";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  return <OidcAuthProvider {...oidcConfig}>{children}</OidcAuthProvider>;
};

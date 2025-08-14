import { ReactNode } from "react";
import { useAuth } from "react-oidc-context";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const auth = useAuth();

  if (!auth.isAuthenticated) {
    return <p>برای مشاهده این بخش باید وارد شوید.</p>;
  }

  return <>{children}</>;
}

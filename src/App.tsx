import { useAuth } from "react-oidc-context";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  const auth = useAuth();

  if (auth.isLoading) {
    return <p>در حال بارگذاری...</p>;
  }

  if (auth.error) {
    return <p>خطا: {auth.error.message}</p>;
  }

  if (!auth.isAuthenticated) {
    return <button onClick={() => auth.signinRedirect()}>ورود</button>;
  }

  return (
    <div>
      <h1>خوش آمدید، {auth.user?.profile.name || "کاربر"}</h1>
      <p>توکن: {auth.user?.access_token}</p>
      <button onClick={() => auth.signoutRedirect()}>خروج</button>

      <ProtectedRoute>
        <h2>این بخش فقط برای کاربران وارد شده قابل مشاهده است</h2>
      </ProtectedRoute>
    </div>
  );
}

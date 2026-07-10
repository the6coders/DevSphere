import { useEffect } from "react";
import AppRoutes from "@/routes/AppRoutes";
import { ToastContainer } from "@/components/ui/Toast";
import { useAuthStore } from "@/store/authStore";

function App() {
  const fetchMe = useAuthStore((s) => s.fetchMe);
  const token = useAuthStore((s) => s.token);

  // Restore session on page refresh when a token already exists
  useEffect(() => {
    if (token) fetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <AppRoutes />
      <ToastContainer />
    </>
  );
}

export default App;

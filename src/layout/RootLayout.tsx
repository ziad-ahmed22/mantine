import { Navigate, useLocation } from "react-router-dom";
import { api } from "../apis";
import AppLayout from "./AppLayout";
import { useLogout } from "../hooks/useLogout";

export default function RootLayout() {
  const logout = useLogout();
  const location = useLocation();
  //   const { currentLang } = useLanguage();
  const auth = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth") as string)
    : false;

  //   useEffect(() => {
  //     socket.connect();
  //     console.log("Socket Connected");

  //     return () => {
  //       socket.disconnect();
  //       console.log("Socket Disconnected");
  //     };
  //   }, []);

  //   useEffect(() => {
  //     if (currentLang.code) {
  //       api.defaults.headers.common["Accept-Language"] = currentLang.code;
  //     }
  //   }, [currentLang.code]);

  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");

      if (token) {
        config.headers.authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.response?.status === 401) {
        logout();
      }
      return Promise.reject(error);
    }
  );

  if (!auth) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  } else {
    return <AppLayout />;
  }
}

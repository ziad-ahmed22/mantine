import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  const auth = JSON.parse(localStorage.getItem("auth") || "false");

  if (auth) {
    window.history.back();
  } else {
    return <Outlet />;
  }
}

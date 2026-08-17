import { useEffect } from "react";
import { useApp } from "../../../hooks/useApp";

export default function UserDetails() {
  const { setBreadcrumbData } = useApp();

  useEffect(() => {
    setBreadcrumbData([
      { text: "users", path: "/users" },
      { text: "user details", path: "/details" },
    ]);
  }, []);

  return <div>UserDetails</div>;
}

import { useEffect } from "react";
import { useApp } from "../../../hooks/useApp";

export default function EditUser() {
  const { setBreadcrumbData } = useApp();

  useEffect(() => {
    setBreadcrumbData([
      { text: "users", path: "/users" },
      { text: "edit user", path: "/edit" },
    ]);
  }, []);

  return <div>EditUser</div>;
}

import { useEffect } from "react";
import { useApp } from "../../../hooks/useApp";
import UsersTable from "./UsersTable";

export default function Users() {
  const { setBreadcrumbData } = useApp();

  useEffect(() => {
    setBreadcrumbData([{ text: "users", path: "/users" }]);
  }, []);

  return <UsersTable />;
}

import { createBrowserRouter, Navigate } from "react-router-dom";

import AuthLayout from "../layout/AuthLayout";
import RootLayout from "../layout/RootLayout";

import Login from "../pages/auth/login/Login";
import Users from "../pages/dahboard/users/Users";
import UserDetails from "../pages/dahboard/users/UserDetails";
import AddUser from "../pages/dahboard/users/AddUser";
import EditUser from "../pages/dahboard/users/EditUser";
import Test from "../pages/dahboard/test/Test";

export const routes = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "*", element: <Navigate to="/auth/login" /> },
    ],
  },

  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to="users" /> },

      { path: "test", element: <Test /> },
      { path: "login2", element: <Login /> },
      { path: "users", element: <Users /> },
      { path: "users/add", element: <AddUser /> },
      { path: "users/edit/:userId", element: <EditUser /> },
      { path: "users/details/:userId", element: <UserDetails /> },

      { path: "*", element: <p>not found</p> },
    ],
  },
]);

import { useContext } from "react";
import AppContextObject from "../context/appContext";

export function useApp() {
  const ctx = useContext(AppContextObject);
  if (!ctx) {
    throw new Error("useApp must be used inside <AppContext>");
  }
  return ctx;
}

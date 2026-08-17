import { createContext, useState, type ReactNode } from "react";
import type { BreadcrumbT } from "../types/types";

type ContextType = {
  breadcrumbData: BreadcrumbT[] | null;
  setBreadcrumbData: (v: BreadcrumbT[] | null) => void;
};

const AppContextObject = createContext<ContextType | null>(null);

export function AppContext({ children }: { children: ReactNode }) {
  const [breadcrumbData, setBreadcrumbData] = useState<BreadcrumbT[] | null>(
    null
  );

  return (
    <AppContextObject.Provider value={{ breadcrumbData, setBreadcrumbData }}>
      {children}
    </AppContextObject.Provider>
  );
}

export default AppContextObject;

import type { SidebarLinkT } from "../../types/types";
import { IconUserFilled } from "@tabler/icons-react";

export const sidebarLinks: SidebarLinkT[] = [
  {
    text: "Users",
    icon: <IconUserFilled size={16} />,
    path: "/users",
  },
];

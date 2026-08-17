import { NavLink } from "@mantine/core";
import { useLocation, useNavigate } from "react-router-dom";
import { sidebarLinks } from "./sidebarLinks";

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav>
      {sidebarLinks.map((item) => {
        if (item.children) {
          return (
            <NavLink
              key={item.text}
              label={item.text}
              leftSection={item.icon}
              childrenOffset={22}
              fz={"sm"}
            >
              {item.children.map((child) => {
                return (
                  <NavLink
                    key={child.text}
                    label={child.text}
                    leftSection={child.icon}
                    childrenOffset={22}
                    onClick={() => navigate(child.path)}
                    fz={"sm"}
                    active={pathname == child.path}
                    bg={pathname == child.path ? "main-light" : ""}
                    c={pathname == child.path ? "main" : ""}
                    fw={pathname == child.path ? 500 : 400}
                  />
                );
              })}
            </NavLink>
          );
        }

        return (
          <NavLink
            key={item.text}
            label={item.text}
            leftSection={item.icon}
            childrenOffset={26}
            onClick={() => navigate(item.path)}
            fz={"sm"}
            active={pathname == item.path}
            bg={pathname == item.path ? "main-light" : ""}
            c={pathname == item.path ? "main" : ""}
            fw={pathname == item.path ? 500 : 400}
          />
        );
      })}
    </nav>
  );
}

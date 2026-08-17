import { Badge, Breadcrumbs } from "@mantine/core";
import { useApp } from "../../hooks/useApp";
import { useNavigate } from "react-router-dom";

export default function MainBreadcrumb() {
  const { breadcrumbData } = useApp();
  const navigate = useNavigate();

  if (!breadcrumbData) return null;

  return (
    <>
      <Breadcrumbs separator="/" separatorMargin={8}>
        {breadcrumbData.map((item, idx) => (
          <Badge
            key={idx}
            color="main"
            radius={"sm"}
            variant={idx == breadcrumbData.length - 1 ? "light" : "light"}
            tt="capitalize"
            className={
              idx == breadcrumbData.length - 1
                ? "cursor-auto"
                : "cursor-pointer"
            }
            onClick={() => {
              if (idx != breadcrumbData.length - 1) {
                navigate(item.path);
              }
            }}
          >
            {item.text}
          </Badge>
        ))}
      </Breadcrumbs>
    </>
  );
}

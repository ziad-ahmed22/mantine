import { ActionIcon, type MantineColor } from "@mantine/core";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

type Props = {
  variant?: "filled" | "outline" | "light" | "subtle" | "gradient" | "white";
  color?:
    | "main"
    | "main-light"
    | "error"
    | "success"
    | "warning"
    | "black2"
    | MantineColor;
  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "compact-xs"
    | "compact-sm"
    | "compact-md"
    | "compact-lg"
    | "compact-xl";
  radius?: number | "xs" | "sm" | "md" | "lg" | "xl";
  style?: CSSProperties;
  type?: "button" | "submit" | "reset";
  onClick: (e?: MouseEvent<HTMLButtonElement>) => void;
  icon: ReactNode;
  disabled?: boolean;
  className?: string;
};

export default function IconButton({
  variant = "subtle",
  color = "main",
  size = "lg",
  radius = "sm",
  style = {},
  type = "button",
  onClick,
  icon,
  disabled = false,
  className = "",
}: Props) {
  return (
    <>
      <ActionIcon
        variant={variant}
        color={color}
        size={size}
        radius={radius}
        style={style}
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={className}
      >
        {icon}
      </ActionIcon>
    </>
  );
}

import { Button, Flex, type MantineColor } from "@mantine/core";
import type { CSSProperties, ReactNode } from "react";
import LoadingIcon from "./LoadingIcon";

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
  onClick?: () => void;
  text?: string;
  preIcon?: ReactNode;
  postIcon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
};

export default function MainButton({
  variant = "gradient",
  color = "main",
  size = "sm",
  radius = "sm",
  style = {},
  type = "button",
  onClick = () => {},
  text = "Submit",
  postIcon,
  preIcon,
  loading = false,
  disabled = false,
}: Props) {
  return (
    <>
      <Button
        variant={variant}
        color={color}
        size={size}
        radius={radius}
        style={style}
        type={type}
        onClick={() => {
          if (!loading) onClick();
        }}
        disabled={disabled}
        className={`${loading ? "cursor-not-allowed" : ""}`}
      >
        <Flex align={"center"} justify={"center"} gap={"10px"}>
          {loading ? <LoadingIcon size={20} /> : preIcon}

          {text}

          {postIcon}
        </Flex>
      </Button>
    </>
  );
}

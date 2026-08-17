import { IconMoon, IconSun } from "@tabler/icons-react";
import IconButton from "./IconButton";
import { useMantineColorScheme } from "@mantine/core";

export default function ThemeToggler() {
  const { toggleColorScheme, colorScheme } = useMantineColorScheme();

  if (colorScheme === "dark") {
    return (
      <IconButton
        variant="light"
        onClick={toggleColorScheme}
        icon={<IconSun size={20} color="white" />}
      />
    );
  }

  return (
    <IconButton
      variant="light"
      onClick={toggleColorScheme}
      icon={<IconMoon size={20} color="black" />}
    />
  );
}

import { Divider, Flex, Text } from "@mantine/core";
import { IconCopyright } from "@tabler/icons-react";

export default function SidebarFooter() {
  return (
    <>
      <Divider />
      <Flex
        bg="main-light"
        h="40px"
        align={"center"}
        justify={"center"}
        gap={4}
      >
        <Text fw={500} fz={12}>
          2025
        </Text>
        <IconCopyright size={14} />
        <Text fw={500} fz={12}>
          Ziad Ahmed
        </Text>
      </Flex>
    </>
  );
}

import { Avatar, Flex } from "@mantine/core";
import {
  IconLayoutSidebarLeftCollapseFilled,
  IconLayoutSidebarRightCollapseFilled,
} from "@tabler/icons-react";
import IconButton from "../common/IconButton";
import ThemeToggler from "../common/ThemeToggler";
import FullScreenToggler from "../common/FullScreenToggler";
import MainBreadcrumb from "../common/MainBreadcrumb";

type Props = {
  opened: boolean;
  onClick: () => void;
};

export default function Header({ opened, onClick }: Props) {
  return (
    <Flex
      h="100%"
      align="center"
      justify="space-between"
      className="overflow-hidden"
      px="sm"
      gap="sm"
    >
      <Flex align="center" gap={"sm"}>
        <IconButton
          onClick={onClick}
          icon={
            opened ? (
              <IconLayoutSidebarLeftCollapseFilled size={32} />
            ) : (
              <IconLayoutSidebarRightCollapseFilled size={32} />
            )
          }
        />
        <MainBreadcrumb />
      </Flex>

      <Flex align="center" gap={"sm"}>
        <FullScreenToggler />
        <ThemeToggler />
        <Avatar variant="filled" radius="xl" size="md" color="main" src={null}>
          ZA
        </Avatar>
      </Flex>
    </Flex>
  );
}

import { Flex, Text } from "@mantine/core";
import IconButton from "../common/IconButton";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from "@tabler/icons-react";

type Props = {
  page: number;
  setPage: (p: number) => void;
  totalPages: number;
};

export default function TablePagination({ page, setPage, totalPages }: Props) {
  return (
    <Flex align={"center"} justify={"space-between"} gap={6}>
      <IconButton
        variant="filled"
        icon={<IconChevronsLeft size={22} />}
        onClick={() => {
          setPage(1);
        }}
        disabled={page > 1 ? false : true}
      />

      <IconButton
        variant="filled"
        icon={<IconChevronLeft size={22} />}
        onClick={() => {
          setPage(page - 1);
        }}
        disabled={page > 1 ? false : true}
      />

      <Text c="main" fw="500" fz="sm">
        {page} / {totalPages}
      </Text>

      <IconButton
        variant="filled"
        icon={<IconChevronRight size={22} />}
        onClick={() => {
          setPage(page + 1);
        }}
        disabled={totalPages > page ? false : true}
      />

      <IconButton
        variant="filled"
        icon={<IconChevronsRight size={22} />}
        onClick={() => {
          setPage(totalPages);
        }}
        disabled={totalPages > page ? false : true}
      />
    </Flex>
  );
}

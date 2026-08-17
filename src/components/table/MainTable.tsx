import { Divider, Flex, Table, Text } from "@mantine/core";
import TablePagination from "./TablePagination";
import ApiResHundlar from "../common/ApiResHundlar";
import EmptyPlaceholder from "../common/EmptyPlaceholder";

type Props = {
  page: number;
  setPage: (p: number) => void;
  totalPages: number;
  totalItems: number;
  headings: string[];
  rows: React.ReactNode;
  isEmpty: boolean;
  emptyMessage?: string;
  loading: boolean;
  error: string;
};

export default function MainTable({
  headings,
  rows,
  page,
  setPage,
  totalPages,
  totalItems,
  isEmpty,
  emptyMessage = "no data found",
  loading,
  error,
}: Props) {
  return (
    <Table.ScrollContainer minWidth={500} type="native">
      <Table
        horizontalSpacing="sm"
        verticalSpacing="sm"
        striped
        highlightOnHover
        withTableBorder
        // withColumnBorders
      >
        <Table.Thead>
          <Table.Tr c="main">
            {headings.map((h) => (
              <Table.Th key={h}>{h}</Table.Th>
            ))}
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {loading && (
            <Table.Td colSpan={headings.length}>
              <ApiResHundlar loading={loading} />
            </Table.Td>
          )}

          {!loading && error && (
            <Table.Td colSpan={headings.length}>
              <ApiResHundlar error={error} />
            </Table.Td>
          )}

          {!loading && !error && isEmpty && (
            <Table.Tr>
              <Table.Td colSpan={headings.length}>
                <EmptyPlaceholder message={emptyMessage} />
              </Table.Td>
            </Table.Tr>
          )}

          {!loading && !error && rows}
        </Table.Tbody>

        {!loading && !error && totalItems > 0 && (
          <Table.Tfoot>
            <Table.Tr>
              <Table.Td colSpan={headings.length}>
                <Divider pb="sm" />
                <Flex align={"center"} justify={"space-between"} gap={4}>
                  <Text c="main" fw="500" fz="sm">
                    Total Items: {totalItems}
                  </Text>

                  {totalPages > 1 && (
                    <TablePagination
                      page={page}
                      setPage={setPage}
                      totalPages={totalPages}
                    />
                  )}
                </Flex>
              </Table.Td>
            </Table.Tr>
          </Table.Tfoot>
        )}
      </Table>
    </Table.ScrollContainer>
  );
}

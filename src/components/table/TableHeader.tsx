import { Box, Flex, Select, Title } from "@mantine/core";
import MainButton from "../common/MainButton";
import { useState, type ReactNode } from "react";
import { IconFilter2Search, IconTablePlus } from "@tabler/icons-react";

const pagesData = [
  { label: "10 Per Page", value: "10" },
  { label: "20 Per Page", value: "20" },
  { label: "30 Per Page", value: "30" },
  { label: "40 Per Page", value: "40" },
  { label: "50 Per Page", value: "50" },
];

type Props = {
  title: string;
  setPage: (n: number) => void;
  setPerPage: (v: number) => void;
  onAdd?: () => void;
  addBtnText?: string;
  addPermission?: string;
  children?: ReactNode;
  filterComponent: ReactNode;
};

export default function TableHeader({
  title,
  setPage,
  setPerPage,
  onAdd,
  addBtnText = "Add",
  addPermission,
  children,
  filterComponent,
}: Props) {
  const [selectedValue, setSelectedValue] = useState(pagesData[0].value);
  const [openFilter, setOpenFilter] = useState(false);

  return (
    <>
      <Flex align={"center"} justify={"space-between"} gap={4} mb="sm">
        <Title order={3}>{title}</Title>

        <Flex align={"center"} gap={12}>
          {filterComponent && (
            <MainButton
              text="Filter"
              variant="light"
              color="main"
              postIcon={<IconFilter2Search size={18} />}
              onClick={() => setOpenFilter((prev) => !prev)}
            />
          )}

          <Select
            data={pagesData}
            onChange={(v) => {
              setSelectedValue(v as string);
              setPage(1);
              setPerPage(Number(v));
            }}
            value={selectedValue}
          />

          {children}

          {onAdd && (
            <MainButton
              text={addBtnText}
              onClick={onAdd}
              preIcon={<IconTablePlus size={18} />}
            />
          )}
        </Flex>
      </Flex>

      <Box
        mb="sm"
        className={`table-filter-wrapper ${openFilter ? "" : "hidden"}`}
      >
        {filterComponent}
      </Box>
    </>
  );
}

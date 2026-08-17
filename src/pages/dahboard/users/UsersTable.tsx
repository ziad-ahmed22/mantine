import { Box, Table, Text } from "@mantine/core";
import MainTable from "../../../components/table/MainTable";
import TableHeader from "../../../components/table/TableHeader";
import TableActions from "../../../components/table/TableActions";
import { useNavigate } from "react-router-dom";
import MainButton from "../../../components/common/MainButton";
import { useLogout } from "../../../hooks/useLogout";
import { usePagination } from "../../../hooks/usePagination";
import { getAllUsersApi } from "../../../apis/users";

export default function UsersTable() {
  const navigate = useNavigate();
  const {
    response,
    loading,
    error,
    setPage,
    setPerPage,
    totalPages,
    totalItems,
    page,
    setMeta,
  } = usePagination(getAllUsersApi);
  console.log(response);

  // inputs
  // table filter
  // confirm modal

  const logout = useLogout();

  return (
    <>
      <TableHeader
        title="Users"
        setPage={setPage}
        setPerPage={setPerPage}
        onAdd={() => navigate("/users/add")}
        filterComponent={
          <Box style={{ border: "2px solid black" }}>
            <Text>asd</Text>
            <Text>asd</Text>
            <Text>asd</Text>
          </Box>
        }
      />

      <MainButton onClick={logout} text="logout" />

      <MainTable
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        setPage={setPage}
        loading={loading}
        error={error}
        isEmpty={response?.data.data.users === 0}
        emptyMessage="No users found"
        headings={["Name", "Email", "Role", "Actions"]}
        rows={
          <>
            {response?.data.data.users.map((row: any) => (
              <Table.Tr key={row.id}>
                <Table.Td>{row.name}</Table.Td>
                <Table.Td>{row.email}</Table.Td>
                <Table.Td>{row.role?.name}</Table.Td>
                <Table.Td>
                  <TableActions
                    hasView
                    viewPermissions={[""]}
                    onViewClick={() => {}}
                    hasEdit
                    editPermissions={[""]}
                    onEditClick={() => {}}
                    hasDelete
                    deletePermissions={[""]}
                    onDeleteClick={() => {}}
                  />
                </Table.Td>
              </Table.Tr>
            ))}
          </>
        }
      />
    </>
  );
}

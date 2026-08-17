import { Flex } from "@mantine/core";
import IconButton from "../common/IconButton";
import { IconEdit, IconEye, IconTrashX } from "@tabler/icons-react";

type Props = {
  hasView?: boolean;
  viewPermissions?: string[];
  onViewClick?: () => void;
  hasEdit?: boolean;
  editPermissions?: string[];
  onEditClick?: () => void;
  hasDelete?: boolean;
  deletePermissions?: string[];
  onDeleteClick?: () => void;
};

export default function TableActions({
  hasView,
  viewPermissions,
  onViewClick,
  hasEdit,
  editPermissions,
  onEditClick,
  hasDelete,
  deletePermissions,
  onDeleteClick,
}: Props) {
  return (
    <Flex align={"center"} gap={12}>
      {hasView && Array.isArray(viewPermissions) && (
        // viewPermissions.some((p) => isAllowedTo(p)) &&
        <IconButton
          icon={<IconEye size={22} />}
          variant="light"
          color="main"
          onClick={() => {
            onViewClick?.();
          }}
        />
      )}

      {hasEdit && Array.isArray(editPermissions) && (
        // editPermissions.some((p) => isAllowedTo(p)) &&
        <IconButton
          icon={<IconEdit size={22} />}
          variant="light"
          color="success"
          onClick={() => {
            onEditClick?.();
          }}
        />
      )}

      {hasDelete && Array.isArray(deletePermissions) && (
        // deletePermissions.some((p) => isAllowedTo(p)) &&
        <IconButton
          icon={<IconTrashX size={22} />}
          variant="light"
          color="error"
          onClick={() => {
            onDeleteClick?.();
          }}
        />
      )}
    </Flex>
  );
}

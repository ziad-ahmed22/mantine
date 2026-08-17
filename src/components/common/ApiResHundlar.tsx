import { Alert, Center, Text } from "@mantine/core";
import LoadingIcon from "./LoadingIcon";

type Props = {
  loading?: boolean;
  error?: string;
  success?: boolean;
  successMsg?: string;
};

export default function ApiResHundlar({
  loading,
  error,
  success,
  successMsg = "success",
}: Props) {
  return (
    <>
      {loading && (
        <Center c="main" py="xs">
          <LoadingIcon />
        </Center>
      )}

      {error && (
        <Alert variant="light" color="error" radius={"sm"} ta={"center"}>
          <Text c={"error"} fz={"md"}>
            {error}
          </Text>
        </Alert>
      )}

      {success && (
        <Alert variant="light" color="success" radius={"sm"} ta={"center"}>
          <Text c={"success"} fz={"md"}>
            {successMsg}
          </Text>
        </Alert>
      )}
    </>
  );
}

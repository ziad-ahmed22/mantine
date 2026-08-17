import { Alert, Text } from "@mantine/core";

type Props = {
  message?: string;
};

export default function EmptyPlaceholder({ message = "no data found" }: Props) {
  return (
    <Alert variant="light" color="main" radius={"sm"} ta={"center"}>
      <Text c={"main"} fz={"md"}>
        {message}
      </Text>
    </Alert>
  );
}

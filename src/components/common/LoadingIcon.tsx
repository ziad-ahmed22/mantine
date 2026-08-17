import { IconLoader } from "@tabler/icons-react";

type Props = {
  size?: number;
};

export default function LoadingIcon({ size = 28 }: Props) {
  return <IconLoader size={size} className="animate-spin" />;
}

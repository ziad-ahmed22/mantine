import { IconMaximize } from "@tabler/icons-react";
import IconButton from "./IconButton";

export default function FullScreenToggler() {
  const goFullscreen = () => {
    const elem = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
      msRequestFullscreen?: () => Promise<void>;
    };

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  return (
    <IconButton
      icon={<IconMaximize />}
      variant="light"
      onClick={goFullscreen}
    />
  );
}

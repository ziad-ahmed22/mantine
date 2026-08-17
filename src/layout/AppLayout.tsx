import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { AppShell, ScrollArea } from "@mantine/core";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";

import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import SidebarHeader from "../components/layout/SidebarHeader";
import SidebarFooter from "../components/layout/SidebarFooter";

export default function AppLayout() {
  const [opened, { toggle, close, open }] = useDisclosure(true);
  const matches = useMediaQuery("(max-width: 48em)");
  // const pinned = useHeadroom({ fixedAt: 0 });
  const headerHeight = 60;
  const navbarWidth = 250;

  useEffect(() => {
    if (matches) close();
    else open();
  }, [matches]);

  return (
    <AppShell
      withBorder={true}
      padding="sm"
      header={{ height: headerHeight, offset: false, collapsed: false }}
      navbar={{
        width: navbarWidth,
        breakpoint: "sm",
        collapsed: { mobile: !opened, desktop: !opened },
      }}
    >
      <AppShell.Header ps={opened ? navbarWidth : 0}>
        <Header opened={opened} onClick={toggle} />
      </AppShell.Header>

      <AppShell.Navbar>
        <AppShell.Section>
          <SidebarHeader />
        </AppShell.Section>
        <AppShell.Section grow component={ScrollArea}>
          <Sidebar />
        </AppShell.Section>
        <AppShell.Section>
          <SidebarFooter />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main pt={headerHeight + 14}>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}

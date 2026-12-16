"use client";

import { SideNav, SideNavItem, SideNavItemGroup } from "@enterwell/react-ui";
import { Button } from "@mui/material";
import { Box } from "@mui/system";
import { useRouter, useSearchParams } from "next/navigation";
import { BrandLogo } from "./internal/BrandLogo";

export function ExampleSideNav() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedItem = searchParams.get("item");
  const show = searchParams.get("show") === "true";
  function setShow(show: boolean) {
    const query = new URLSearchParams(Array.from(searchParams.entries()));
    if (!show) query.delete("show");
    else query.set("show", show.toString());
    router.push(`?${query.toString()}`, { scroll: false });
  }

  return (
    <>
      <Button variant="contained" onClick={() => setShow(!show)}>
        Toggle SideNav
      </Button>
      {show && (
        <Box sx={{ contain: "paint", width: "100%", height: { xs: 65, md: 330 } }}>
          {/* // @highlight-start */}
          <SideNav
            header={<BrandLogo />}
            sx={{ backgroundColor: "background.paper", maxWidth: "100%" }}
          >
            <SideNavItem href="?item=1&show=true#example" selected={selectedItem === "1"}>
              Item 1
            </SideNavItem>
            <SideNavItem href="?item=2&show=true#example" selected={selectedItem === "2"}>
              Item 2
            </SideNavItem>
            <SideNavItemGroup
              label="Group 1"
              defaultExpanded={selectedItem === "3" || selectedItem === "4"}
            >
              <SideNavItem href="?item=3&show=true#example" selected={selectedItem === "3"}>
                Item 3
              </SideNavItem>
              <SideNavItem href="?item=4&show=true#example" selected={selectedItem === "4"}>
                Item 4
              </SideNavItem>
            </SideNavItemGroup>
          </SideNav>
          {/* // @highlight-end */}
        </Box>
      )}
    </>
  );
}

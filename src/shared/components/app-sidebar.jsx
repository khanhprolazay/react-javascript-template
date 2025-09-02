"use client"

import * as React from "react"
import {
  GalleryVerticalEnd,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { extractSidebarItems } from "@/utils/route-to-sidebar"

// Import all feature routes
import dashboardRoutes from '../../dashboard/routes'
import usersRoutes from '../../users/routes'
import clientsRoutes from '../../clients/routes'
import settingsRoutes from '../../settings/routes'

// Combine all routes
const allRoutes = [
  ...dashboardRoutes,
  ...usersRoutes,
  ...clientsRoutes,
  ...settingsRoutes,
];

// Generate sidebar items from routes
const navMainItems = extractSidebarItems(allRoutes, '/admin');

const data = {
  user: {
    name: "test",
    email: "m@example.com",
    avatar: "https://avatars.githubusercontent.com/u/10997562?v=4",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
  ],
  navMain: navMainItems,
}

export function AppSidebar({
  ...props
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

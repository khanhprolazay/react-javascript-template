import { ChevronRight } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

import { Link, useNavigate } from "react-router-dom"

export function NavMain({
  items
}) {

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => <NavMainItem key={item?.title} item={item} />)}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function NavMainItem({ item }) {
  const navigate = useNavigate();
  const isHaveChildrendItems = item?.items && item.items.length > 0;

  const handleNavMainItemClick = () => {
    if (isHaveChildrendItems) {
      navigate(item.items[0].url);
    } else {
      navigate(item.url);
    }
  };

  return (
    <Collapsible
      key={item.title}
      asChild
      defaultOpen={item.isActive}
      className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title} onClick={handleNavMainItemClick}>
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            {isHaveChildrendItems && <ChevronRight
              className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        {isHaveChildrendItems && <CollapsibleContent>
          <SidebarMenuSub>
            {item.items?.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton asChild>
                  <Link to={subItem.url}>
                    <span>{subItem.title}</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>}
      </SidebarMenuItem>
    </Collapsible>
  )
}


import { NavLink, useLocation } from "react-router-dom";
import { 
  Home, 
  Calendar, 
  Users, 
  FileText, 
  CreditCard, 
  MessageSquare, 
  Settings,
  LogOut,
  User,
  Shield
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface TherapistSidebarProps {
  user: any;
  onSignOut: () => void;
}

const menuItems = [
  { title: "Dashboard", url: "/therapist/dashboard", icon: Home },
  { title: "Appointments", url: "/therapist/appointments", icon: Calendar },
  { title: "Client Management", url: "/therapist/clients", icon: Users },
  { title: "Session Notes", url: "/therapist/notes", icon: FileText },
  { title: "Billing & Payments", url: "/therapist/billing", icon: CreditCard },
  { title: "Messages", url: "/therapist/messages", icon: MessageSquare },
  { title: "Practice Settings", url: "/therapist/settings", icon: Settings },
];

export function TherapistSidebar({ user, onSignOut }: TherapistSidebarProps) {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-primary/10 text-primary font-medium border-r-2 border-primary" : "hover:bg-muted/50";

  const userInitials = user?.user_metadata?.first_name?.[0] + user?.user_metadata?.last_name?.[0] || "TH";
  const isCollapsed = state === "collapsed";

  // Mock verification status - in real app, this would come from the database
  const verificationStatus = "verified" as "pending" | "verified" | "rejected";

  return (
    <Sidebar className={isCollapsed ? "w-14" : "w-64"} collapsible="icon">
      <SidebarHeader className="border-b p-4">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.user_metadata?.avatar_url} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-sm">
                {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Therapist</span>
                {verificationStatus === "verified" && (
                  <Badge variant="secondary" className="text-xs px-1 py-0">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
                {verificationStatus === "pending" && (
                  <Badge variant="outline" className="text-xs px-1 py-0">
                    Pending
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="flex flex-col items-center gap-1">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.user_metadata?.avatar_url} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            {verificationStatus === "verified" && (
              <Shield className="h-3 w-3 text-green-600" />
            )}
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Practice Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass}>
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <NavLink to="/therapist/profile" className={getNavClass}>
                <User className="h-4 w-4" />
                {!isCollapsed && <span>Profile</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              size="sm"
              onClick={onSignOut}
              className="w-full justify-start p-2 h-8"
            >
              <LogOut className="h-4 w-4" />
              {!isCollapsed && <span className="ml-2">Sign Out</span>}
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { Loader2, List, PlusCircle } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const DashboardLayout = () => {
  const navigate = useNavigate();

  const initials = "U";

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="sticky top-0 z-30 shrink-0 border-b bg-card">
            <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger className="shrink-0" />
                <h1 className="truncate text-base font-bold text-foreground sm:text-lg">হোল্ডিং কার্ড ম্যানেজার</h1>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="shrink-0 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 max-w-[calc(100vw-1rem)]">
                  <DropdownMenuLabel className="font-normal">
                    <p className="truncate text-sm font-medium">ব্যবহারকারী</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/holdings")}>
                    <List className="mr-2 h-4 w-4" />
                    হোল্ডিং তালিকা
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/holdings/add")}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    নতুন হোল্ডিং
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="container flex-1 overflow-y-auto overflow-x-hidden py-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;


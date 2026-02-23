// src/pages/DoctorDashboard.tsx
import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Activity, Calendar, Users, FileText, TrendingUp, Settings, 
  MoreVertical, Bell, Search, LogOut , UserRoundPen
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Gets the current URL path
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Map paths to your navigation items
  const navItems = [
    { icon: TrendingUp, label: "Dashboard", path: "/doctor" },
    { icon: Calendar, label: "Appointments", path: "/doctor/appointments" },
    { icon: Users, label: "Availability", path: "/doctor/availability" },
    { icon: UserRoundPen , label: "Profile", path: "/doctor/profile" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border bg-card transition-all duration-300 ${
          sidebarCollapsed ? "w-16" : "w-64"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center gap-2 p-4 border-b border-border">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          {!sidebarCollapsed && <span className="font-bold text-lg gradient-text">MediSlot</span>}
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            // Check if current URL matches the item's path
            const isActive = location.pathname === item.path || (item.path === '/doctor' && location.pathname === '/doctor/');
            
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)} // Navigate instead of setting state
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-3 border-t border-border">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "ml-16" : "ml-64"}`}>
        {/* Top Bar Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-xl px-6 py-3">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <MoreVertical className="h-5 w-5 text-muted-foreground" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-foreground">Good Morning, Dr. Reddy 👋</h1>
              <p className="text-sm text-muted-foreground">You have 6 appointments today</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search patients..." className="pl-9 w-64 h-9" />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">DR</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Dynamic Content Rendering */}
        <main className="p-6">
          {/* Outlet automatically renders the component matching the nested route in App.tsx */}
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};

export default DoctorDashboard;
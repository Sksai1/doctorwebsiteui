import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity, Calendar, FileText, Clock, Bell, Search, Heart, Pill,
  ChevronRight, LogOut, Settings, User, MapPin, Star, Plus,
  CheckCircle2, AlertCircle, Stethoscope, BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const upcomingAppointments = [
  { id: 1, doctor: "Dr. Reddy", specialty: "Cardiology", date: "Today", time: "10:00 AM", branch: "Vijayawada", status: "confirmed" },
  { id: 2, doctor: "Dr. Lakshmi", specialty: "Dermatology", date: "Tomorrow", time: "11:30 AM", branch: "Guntur", status: "confirmed" },
  { id: 3, doctor: "Dr. Suresh", specialty: "Orthopedics", date: "Feb 24", time: "09:00 AM", branch: "Visakhapatnam", status: "pending" },
];

const pastAppointments = [
  { doctor: "Dr. Reddy", specialty: "Cardiology", date: "Feb 18", prescription: true },
  { doctor: "Dr. Anand", specialty: "General", date: "Feb 10", prescription: true },
  { doctor: "Dr. Priya", specialty: "ENT", date: "Jan 28", prescription: false },
];

const topDoctors = [
  { name: "Dr. Reddy", specialty: "Cardiology", rating: 4.9, available: true },
  { name: "Dr. Lakshmi", specialty: "Dermatology", rating: 4.8, available: true },
  { name: "Dr. Suresh", specialty: "Orthopedics", rating: 4.7, available: false },
  { name: "Dr. Anand", specialty: "General Medicine", rating: 4.9, available: true },
];

const healthMetrics = [
  { label: "Blood Pressure", value: "120/80", unit: "mmHg", status: "normal", icon: Heart },
  { label: "Heart Rate", value: "72", unit: "bpm", status: "normal", icon: Activity },
  { label: "Next Medication", value: "2:00 PM", unit: "", status: "upcoming", icon: Pill },
  { label: "Appointments Left", value: "3", unit: "this month", status: "info", icon: Calendar },
];

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navItems = [
    { icon: BarChart3, label: "Dashboard", active: true },
    { icon: Calendar, label: "Appointments" },
    { icon: Stethoscope, label: "Find Doctors" },
    { icon: FileText, label: "Records" },
    { icon: Pill, label: "Prescriptions" },
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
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
        <div className="flex items-center gap-2 p-4 border-b border-border">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          {!sidebarCollapsed && <span className="font-bold text-lg gradient-text">MediSlot</span>}
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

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

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "ml-16" : "ml-64"}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-xl px-6 py-3">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Activity className="h-5 w-5 text-muted-foreground" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-foreground">Hello, Rajesh 👋</h1>
              <p className="text-sm text-muted-foreground">Here's your health overview</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search doctors, specialties..." className="pl-9 w-64 h-9" />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-accent text-accent-foreground text-sm font-bold">RK</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="p-6 space-y-6">
          {/* Quick Book CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-gradient-to-r from-primary to-accent border-0 text-primary-foreground overflow-hidden relative">
              <div className="absolute inset-0 retro-grid opacity-10" />
              <CardContent className="p-6 relative z-10 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-xl font-bold">Book an Appointment</h2>
                  <p className="text-sm text-white/80 mt-1">Find a doctor and schedule your visit in seconds</p>
                </div>
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2">
                  <Plus className="h-4 w-4" /> Book Now
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Health Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {healthMetrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{metric.label}</p>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-2xl font-bold text-foreground">{metric.value}</span>
                          <span className="text-xs text-muted-foreground">{metric.unit}</span>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                        <metric.icon className="h-5 w-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming Appointments */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
                  <Button size="sm" variant="ghost" className="gap-1 text-primary">
                    View All <ChevronRight className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingAppointments.map((apt, i) => (
                    <motion.div
                      key={apt.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-11 w-11">
                          <AvatarFallback className="bg-primary/10 text-primary font-medium">
                            {apt.doctor.split(" ").pop()?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{apt.doctor}</p>
                          <p className="text-xs text-muted-foreground">{apt.specialty}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" /> {apt.branch}
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-sm font-medium text-foreground">{apt.date}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" /> {apt.time}
                        </div>
                        <Badge
                          variant={apt.status === "confirmed" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {apt.status === "confirmed" ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <AlertCircle className="h-3 w-3 mr-1" />}
                          {apt.status}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Top Doctors */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Top Doctors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topDoctors.map((doc, i) => (
                  <motion.div
                    key={doc.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-accent/10 text-accent text-sm">
                          {doc.name.split(" ").pop()?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-xs text-yellow-500">
                        <Star className="h-3 w-3 fill-current" /> {doc.rating}
                      </div>
                      <span className={`text-xs ${doc.available ? "text-green-500" : "text-muted-foreground"}`}>
                        {doc.available ? "Available" : "Busy"}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Past Appointments */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg">Recent Visit History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {pastAppointments.map((apt, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="p-4 rounded-xl border border-border hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-muted">
                        <Stethoscope className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{apt.doctor}</p>
                        <p className="text-xs text-muted-foreground">{apt.specialty}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{apt.date}</span>
                      {apt.prescription && (
                        <Badge variant="outline" className="text-xs gap-1">
                          <FileText className="h-3 w-3" /> Prescription
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default PatientDashboard;

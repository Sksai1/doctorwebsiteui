import { motion } from "framer-motion";
import { 
  Calendar, Users, FileText, TrendingUp, Clock, ChevronRight, 
  Plus, CheckCircle2, AlertCircle, XCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const todayAppointments = [
  { id: 1, name: "Rajesh Kumar", patientName: "Rajesh Kumar", time: "09:00 AM", type: "Consultation", status: "confirmed", duration: "30 min", clinic: "Main Clinic" },
  { id: 2, name: "Priya Sharma", patientName: "Priya Sharma", time: "09:30 AM", type: "Follow-up", status: "confirmed", duration: "15 min", clinic: "Main Clinic" },
  { id: 3, name: "Amit Patel", patientName: "Amit Patel", time: "10:00 AM", type: "Check-up", status: "pending", duration: "45 min", clinic: "Branch Clinic" },
  { id: 4, name: "Sunita Devi", patientName: "Sunita Devi", time: "10:30 AM", type: "Consultation", status: "confirmed", duration: "30 min", clinic: "Main Clinic" },
  { id: 5, name: "Vikram Singh", patientName: "Vikram Singh", time: "11:00 AM", type: "Emergency", status: "cancelled", duration: "1 hr", clinic: "Main Clinic" },
  { id: 6, name: "Lakshmi Rao", patientName: "Lakshmi Rao", time: "11:30 AM", type: "Follow-up", status: "confirmed", duration: "15 min", clinic: "Branch Clinic" },
];

const recentPatients = [
  { name: "Rajesh Kumar", age: 45, lastVisit: "Today", condition: "Hypertension" },
  { name: "Priya Sharma", age: 32, lastVisit: "Yesterday", condition: "Diabetes" },
  { name: "Amit Patel", age: 58, lastVisit: "2 days ago", condition: "Cardiac" },
  { name: "Sunita Devi", age: 28, lastVisit: "3 days ago", condition: "General" },
];

const weeklyData = [
  { day: "Mon", count: 12 },
  { day: "Tue", count: 18 },
  { day: "Wed", count: 15 },
  { day: "Thu", count: 22 },
  { day: "Fri", count: 19 },
  { day: "Sat", count: 8 },
];

const statusIcon = (status: string) => {
  switch (status) {
    case "confirmed": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    case "pending": return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    case "cancelled": return <XCircle className="h-4 w-4 text-red-500" />;
    default: return null;
  }
};

export default function DoctorOverview() {
  const maxCount = Math.max(...weeklyData.map((d) => d.count));

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Appointments", value: "6", icon: Calendar, change: "+2 from yesterday", color: "text-primary" },
          { label: "Total Patients", value: "1,248", icon: Users, change: "+18 this week", color: "text-accent" },
          { label: "Pending Reviews", value: "12", icon: FileText, change: "3 urgent", color: "text-yellow-500" },
          { label: "Revenue (Month)", value: "₹2.4L", icon: TrendingUp, change: "+12% vs last month", color: "text-green-500" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1 text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className={`p-2.5 rounded-xl bg-muted ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg">Today's Appointments</CardTitle>
              <Button size="sm" variant="outline" className="gap-1">
                <Plus className="h-4 w-4" /> New
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {todayAppointments.map((apt, i) => (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                        {apt.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm text-foreground">{apt.name}</p>
                      <p className="text-xs text-muted-foreground">{apt.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {apt.time}
                    </div>
                    {statusIcon(apt.status)}
                    <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Weekly Chart */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-8">{d.day}</span>
                  <div className="flex-1 bg-muted rounded-full h-6 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(d.count / maxCount) * 100}%` }}
                      transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    />
                  </div>
                  <span className="text-sm font-medium text-foreground w-6 text-right">{d.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-lg">Recent Patients</CardTitle>
          <Button variant="ghost" size="sm" className="gap-1 text-primary">
            View All <ChevronRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentPatients.map((patient, i) => (
              <motion.div
                key={patient.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="p-4 rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-accent/10 text-accent text-sm font-medium">
                      {patient.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm text-foreground">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">Age: {patient.age}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Last Visit</span>
                    <span className="text-foreground">{patient.lastVisit}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Condition</span>
                    <Badge variant="secondary" className="text-xs h-5">{patient.condition}</Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
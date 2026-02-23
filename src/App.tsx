// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import NotFound from "./pages/NotFound";
import { Profile } from "./pages/Profile";
import { Appointments } from "./pages/Appointments";
import { ManageAvailability } from "./pages/ManageAvailability";
import DoctorOverview from "./pages/DoctorOverview"; // Make sure to import this!

const queryClient = new QueryClient();

// Add the translations object here so the routes can use it

const dummyClinics = [
  { id: 'all', name: 'All Clinics' },
  { id: '1', name: 'City Medical Center' },
  { id: '2', name: 'Downtown Clinic' }
];

const dummyAppointments = [
  {
    id: 1,
    patientName: 'John Doe',
    time: '09:00 AM',
    date: '2024-01-18',
    clinic: 'City Medical Center',
    status: 'confirmed',
    type: 'video',
    duration: '30 min',
    patientDetails: {
      age: 45,
      gender: 'Male',
      phone: '+1 (555) 987-6543',
      email: 'john.doe@email.com',
      bloodType: 'O+',
      allergies: 'Penicillin, Shellfish',
      medicalHistory: 'Hypertension, Diabetes Type 2',
      currentMedications: 'Metformin 500mg, Lisinopril 10mg',
      reasonForVisit: 'Routine cardiology check-up'
    },
    notes: 'Patient reports occasional chest discomfort during exercise.'
  },
  {
    id: 2,
    patientName: 'Jane Smith',
    time: '10:30 AM',
    date: '2024-01-18',
    clinic: 'City Medical Center',
    status: 'pending',
    type: 'in-person',
    duration: '45 min',
    patientDetails: {
      age: 32,
      gender: 'Female',
      phone: '+1 (555) 456-7890',
      email: 'jane.smith@email.com',
      bloodType: 'A-',
      allergies: 'None known',
      medicalHistory: 'Anxiety, Migraine',
      currentMedications: 'Sertraline 50mg, Sumatriptan PRN',
      reasonForVisit: 'Follow-up for anxiety management'
    },
    notes: 'New patient, requesting anxiety management consultation.'
  },
  {
    id: 3,
    patientName: 'Mike Johnson',
    time: '02:00 PM',
    date: '2024-01-18',
    clinic: 'Downtown Clinic',
    status: 'completed',
    type: 'phone',
    duration: '20 min',
    patientDetails: {
      age: 58,
      gender: 'Male',
      phone: '+1 (555) 234-5678',
      email: 'mike.johnson@email.com',
      bloodType: 'B+',
      allergies: 'Aspirin',
      medicalHistory: 'Coronary Artery Disease, High Cholesterol',
      currentMedications: 'Atorvastatin 40mg, Clopidogrel 75mg',
      reasonForVisit: 'Post-procedure follow-up'
    },
    notes: 'Patient doing well post-angioplasty. Continue current medications.'
  }
];

const translations = {
  en: {
    overview: 'Overview',
    appointments: 'Appointments',
    availability: 'Availability',
    profile: 'Profile',
    support: 'Support',
    myClinic: 'My Clinic',
    logout: 'Logout',
    totalAppointments: 'Total Appointments',
    todayAppointments: 'Today\'s Appointments',
    earnings: 'Monthly Earnings',
    patients: 'Total Patients',
    pending: 'Pending',
    confirmed: 'Confirmed',
    completed: 'Completed',
    cancelled: 'Cancelled',
    start: 'Start',
    end: 'End',
    cancel: 'Cancel',
    reschedule: 'Reschedule',
    patientName: 'Patient Name',
    time: 'Time',
    clinic: 'Clinic',
    status: 'Status',
    setAvailability: 'Set Availability',
    selectClinic: 'Select Clinic',
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday',
    manageAvailability: 'Manage Availability',
    timeSlots: 'Time Slots',
    addSlot: 'Add Slot',
    startTime: 'Start Time',
    endTime: 'End Time',
    enabled: 'Enabled',
    saveAvailability: 'Save Availability',
    editProfile: 'Edit Profile',
    personalInfo: 'Personal Information',
    professionalInfo: 'Professional Information',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    specialization: 'Specialization',
    experience: 'Experience',
    about: 'About',
    education: 'Education',
    certifications: 'Certifications',
    languages: 'Languages',
    consultationFee: 'Consultation Fee',
    followUpFee: 'Follow-up Fee',
    save: 'Save',
    edit: 'Edit',
    supportTickets: 'Support Tickets',
    createTicket: 'Create New Ticket',
    subject: 'Subject',
    description: 'Description',
    priority: 'Priority',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    open: 'Open',
    inProgress: 'In Progress',
    closed: 'Closed',
    clinicInfo: 'Clinic Information',
    address: 'Address',
    operatingHours: 'Operating Hours',
    facilities: 'Facilities',
    switchClinic: 'Switch Clinic',
    appointmentDetails: 'Appointment Details',
    patientInfo: 'Patient Information',
    patientContact: 'Patient Contact',
    appointmentType: 'Appointment Type',
    consultationNotes: 'Consultation Notes',
    backToAppointments: 'Back to Appointments',
    rescheduleAppointment: 'Reschedule Appointment',
    newDateTime: 'New Date & Time',
    reason: 'Reason for Reschedule',
    confirmReschedule: 'Confirm Reschedule',
    age: 'Age',
    gender: 'Gender',
    bloodType: 'Blood Type',
    allergies: 'Allergies'
  }
};


const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          
          {/* Nested Doctor Routes */}
          <Route path="/doctor" element={<DoctorDashboard />}>
            <Route index element={<DoctorOverview />} />
            <Route 
              path="appointments" 
              element={
                <Appointments 
                  language="en" 
                  t={translations} 
                  appointments={dummyAppointments} 
                  clinics={dummyClinics}
                  onSelectAppointment={(apt) => console.log("Selected:", apt)} 
                />
              } 
            />
            <Route 
              path="availability" 
              element={<ManageAvailability language="en" t={translations} />} 
            />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
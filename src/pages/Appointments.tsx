import React, { useState, useEffect } from 'react';
import { Eye, Video, Phone, MapPin, Calendar, ArrowLeft, MessageSquare } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

interface AppointmentsProps {
  language: 'en' | 'ur';
  t: Record<string, any>;
  appointments: any[];
  clinics: any[];
  onSelectAppointment: (appointment: any) => void;
}

export function Appointments({
  language,
  t,
  appointments,
  clinics,
  onSelectAppointment
}: AppointmentsProps) {
  const [selectedClinic, setSelectedClinic] = useState('all');
  // Add state to track the currently viewed appointment details
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [consultationNotes, setConsultationNotes] = useState('');

  // Initialize consultation notes when an appointment is selected
  useEffect(() => {
    if (selectedAppointment) {
      setConsultationNotes(selectedAppointment.notes || '');
    }
  }, [selectedAppointment]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAppointmentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'phone': return <Phone className="h-4 w-4" />;
      case 'in-person': return <MapPin className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const handleSelectAppointment = (appointment: any) => {
    setSelectedAppointment(appointment);
    onSelectAppointment(appointment); // Still call the prop in case the parent needs to know
  };

  // 1. Render Detailed View if an appointment is selected
  if (selectedAppointment) {
    const patient = selectedAppointment.patientDetails;
    
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => setSelectedAppointment(null)}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t[language].backToAppointments}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Information */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>{t[language].patientInfo}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <p className="text-lg font-medium">{selectedAppointment.patientName}</p>
                </div>
                <div>
                  <Label>{t[language].age}</Label>
                  <p>{patient.age} years old</p>
                </div>
                <div>
                  <Label>{t[language].gender}</Label>
                  <p>{patient.gender}</p>
                </div>
                <div>
                  <Label>{t[language].bloodType}</Label>
                  <p>{patient.bloodType}</p>
                </div>
                <div>
                  <Label>{t[language].phone}</Label>
                  <p>{patient.phone}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p>{patient.email}</p>
                </div>
              </div>

              <Separator className="my-4" />

              <div>
                <Label>{t[language].allergies}</Label>
                <p className="text-red-600">{patient.allergies}</p>
              </div>

              <div>
                <Label>Medical History</Label>
                <p>{patient.medicalHistory}</p>
              </div>

              <div>
                <Label>Current Medications</Label>
                <p>{patient.currentMedications}</p>
              </div>

              <div>
                <Label>Reason for Visit</Label>
                <p>{patient.reasonForVisit}</p>
              </div>

              <div className="pt-4">
                <Label>{t[language].consultationNotes}</Label>
                <Textarea
                  value={consultationNotes}
                  onChange={(e) => setConsultationNotes(e.target.value)}
                  placeholder="Add consultation notes..."
                  rows={4}
                  className="mt-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Appointment Details Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{t[language].appointmentDetails}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Date</Label>
                  <p>{new Date(selectedAppointment.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label>{t[language].time}</Label>
                  <p>{selectedAppointment.time}</p>
                </div>
                <div>
                  <Label>Duration</Label>
                  <p>{selectedAppointment.duration}</p>
                </div>
                <div>
                  <Label>{t[language].appointmentType}</Label>
                  <div className="flex items-center gap-2 mt-1">
                    {getAppointmentIcon(selectedAppointment.type)}
                    <span className="capitalize">{selectedAppointment.type}</span>
                  </div>
                </div>
                <div>
                  <Label>{t[language].status}</Label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(selectedAppointment.status)}>
                      {t[language][selectedAppointment.status as keyof typeof t[typeof language]]}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label>{t[language].clinic}</Label>
                  <p>{selectedAppointment.clinic}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  {t[language].rescheduleAppointment}
                </Button>
                <Button variant="outline" className="w-full">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message Patient
                </Button>
                <Button variant="outline" className="w-full">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Patient
                </Button>
                {selectedAppointment.status === 'confirmed' && (
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Mark as Completed
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // 2. Render standard List View if no appointment is selected
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">{t[language].appointments}</h1>
        <Select value={selectedClinic} onValueChange={setSelectedClinic}>
          <SelectTrigger className="w-48 bg-card">
            <SelectValue placeholder={t[language].selectClinic} />
          </SelectTrigger>
          <SelectContent>
            {clinics.map((clinic) => (
              <SelectItem key={clinic.id} value={clinic.id}>
                {clinic.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Appointment Status Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">{t[language].pending}</TabsTrigger>
          <TabsTrigger value="confirmed">{t[language].confirmed}</TabsTrigger>
          <TabsTrigger value="completed">{t[language].completed}</TabsTrigger>
          <TabsTrigger value="cancelled">{t[language].cancelled}</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-0 sm:p-6">
              <div className="space-y-3">
                {appointments.map((appointment) => (
                  <div 
                    key={appointment.id} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border/50 rounded-lg hover:shadow-md hover:border-border transition-all cursor-pointer bg-card"
                    onClick={() => handleSelectAppointment(appointment)}
                  >
                    <div className="flex items-center gap-6 mb-4 sm:mb-0">
                      <div className="flex items-center gap-2 text-primary min-w-[100px]">
                        {getAppointmentIcon(appointment.type)}
                        <span className="text-sm font-medium">{appointment.time}</span>
                      </div>
                      <div className="min-w-[150px]">
                        <p className="text-sm font-semibold">{appointment.patientName}</p>
                        <p className="text-xs text-muted-foreground">{appointment.duration}</p>
                      </div>
                      <div className="min-w-[180px] hidden md:block">
                        <p className="text-sm text-muted-foreground">{appointment.clinic}</p>
                      </div>
                      <Badge className={getStatusColor(appointment.status)}>
                        {t[language][appointment.status as keyof typeof t[typeof language]]}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleSelectAppointment(appointment)}
                      >
                        <Eye className="h-4 w-4 mr-1.5" />
                        View Details
                      </Button>
                      
                      {appointment.status === 'pending' && (
                        <>
                          <Button size="sm" variant="outline">
                            {t[language].reschedule}
                          </Button>
                          <Button size="sm" variant="destructive">
                            {t[language].cancel}
                          </Button>
                        </>
                      )}
                      {appointment.status === 'confirmed' && (
                        <>
                          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            {t[language].start}
                          </Button>
                          <Button size="sm" variant="outline">
                            {t[language].reschedule}
                          </Button>
                        </>
                      )}
                      {appointment.status === 'completed' && (
                        <Button size="sm" variant="secondary" disabled>
                          {t[language].completed}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
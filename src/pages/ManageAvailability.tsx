import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ManageAvailabilityProps {
  language: 'en' | 'ur';
  t: Record<string, any>;
}

export function ManageAvailability({ language, t }: ManageAvailabilityProps) {
  const [availability, setAvailability] = useState({
    monday: { enabled: true, startTime: '09:00', endTime: '17:00', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    tuesday: { enabled: true, startTime: '09:00', endTime: '17:00', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    wednesday: { enabled: true, startTime: '09:00', endTime: '17:00', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    thursday: { enabled: true, startTime: '09:00', endTime: '17:00', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    friday: { enabled: true, startTime: '09:00', endTime: '17:00', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    saturday: { enabled: false, startTime: '10:00', endTime: '14:00', slots: [] },
    sunday: { enabled: false, startTime: '10:00', endTime: '14:00', slots: [] }
  });

  const generateTimeSlots = (startTime: string, endTime: string) => {
    const slots = [];
    const start = parseInt(startTime.split(':')[0]);
    const end = parseInt(endTime.split(':')[0]);
    
    for (let hour = start; hour < end; hour++) {
      slots.push(String(hour).padStart(2, '0') + ':00');
      slots.push(String(hour).padStart(2, '0') + ':30');
    }
    return slots;
  };

  const updateDayAvailability = (day: string, field: string, value: any) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day as keyof typeof prev],
        [field]: value,
        ...(field === 'startTime' || field === 'endTime' ? {
          slots: generateTimeSlots(
            field === 'startTime' ? value : prev[day as keyof typeof prev].startTime,
            field === 'endTime' ? value : prev[day as keyof typeof prev].endTime
          )
        } : {})
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">{t[language].manageAvailability}</h1>
        <Button 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => alert('Availability saved successfully!')}
        >
          {t[language].saveAvailability}
        </Button>
      </div>

      <div className="space-y-4">
        {Object.entries(availability).map(([day, dayAvailability]) => (
          <Card key={day}>
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Day Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg capitalize">{t[language][day as keyof typeof t[typeof language]]}</h3>
                    <Switch
                      checked={dayAvailability.enabled}
                      onCheckedChange={(checked) => updateDayAvailability(day, 'enabled', checked)}
                    />
                    <span className="text-sm text-gray-500">
                      {dayAvailability.enabled ? t[language].enabled : 'Disabled'}
                    </span>
                  </div>
                </div>

                {dayAvailability.enabled && (
                  <>
                    {/* Time Range */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>{t[language].startTime}</Label>
                        <Select 
                          value={dayAvailability.startTime} 
                          onValueChange={(value) => updateDayAvailability(day, 'startTime', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {['08:00', '09:00', '10:00', '11:00'].map(time => (
                              <SelectItem key={time} value={time}>{time}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>{t[language].endTime}</Label>
                        <Select 
                          value={dayAvailability.endTime} 
                          onValueChange={(value) => updateDayAvailability(day, 'endTime', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {['16:00', '17:00', '18:00', '19:00', '20:00'].map(time => (
                              <SelectItem key={time} value={time}>{time}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <Label>{t[language].timeSlots} ({dayAvailability.slots.length} slots available)</Label>
                      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 mt-2">
                        {dayAvailability.slots.map((slot, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border rounded text-sm">
                            <span>{slot}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-4 w-4 p-0 text-red-500 hover:text-red-700"
                              onClick={() => {
                                const newSlots = dayAvailability.slots.filter((_, i) => i !== index);
                                updateDayAvailability(day, 'slots', newSlots);
                              }}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
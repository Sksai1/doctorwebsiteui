import { useState } from 'react';
import { Save, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export function Profile() {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Dr. Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@docrib.com',
    phone: '+1 (555) 123-4567',
    specialization: 'Cardiologist',
    experience: '15 years',
    about: 'Board-certified cardiologist with extensive experience in cardiovascular diseases, preventive cardiology, and cardiac interventions.',
    education: 'MD from Harvard Medical School, Residency at Johns Hopkins Hospital',
    certifications: 'American Board of Internal Medicine - Cardiovascular Disease',
    languages: 'English, Spanish, French',
    consultationFee: '$200',
    followUpFee: '$150'
  });

  const handleProfileSave = () => {
    setIsEditingProfile(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Profile</h1>
        <Button
          onClick={() => isEditingProfile ? handleProfileSave() : setIsEditingProfile(true)}
          className={isEditingProfile ? "bg-green-600 hover:bg-green-700 text-white" : "bg-primary hover:bg-primary/90"}
        >
          {isEditingProfile ? (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save
            </>
          ) : (
            <>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Picture */}
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl text-primary font-bold">
                {profileData.firstName.charAt(0)}{profileData.lastName.charAt(0)}
              </span>
            </div>
            <h3 className="text-lg font-medium mb-1">{profileData.firstName} {profileData.lastName}</h3>
            <p className="text-sm text-muted-foreground">{profileData.specialization}</p>
            <Button variant="outline" className="mt-4" disabled={!isEditingProfile}>
              Change Photo
            </Button>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>First Name</Label>
                <Input
                  value={profileData.firstName}
                  onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
              <div>
                <Label>Last Name</Label>
                <Input
                  value={profileData.lastName}
                  onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  value={profileData.email}
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
              <div>
                <Label>Specialization</Label>
                <Input
                  value={profileData.specialization}
                  onChange={(e) => setProfileData({...profileData, specialization: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
              <div>
                <Label>Experience</Label>
                <Input
                  value={profileData.experience}
                  onChange={(e) => setProfileData({...profileData, experience: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
            </div>
            
            <div>
              <Label>About</Label>
              <Textarea
                value={profileData.about}
                onChange={(e) => setProfileData({...profileData, about: e.target.value})}
                disabled={!isEditingProfile}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Professional Information */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Professional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Education</Label>
                <Textarea
                  value={profileData.education}
                  onChange={(e) => setProfileData({...profileData, education: e.target.value})}
                  disabled={!isEditingProfile}
                  rows={2}
                />
              </div>
              <div>
                <Label>Certifications</Label>
                <Textarea
                  value={profileData.certifications}
                  onChange={(e) => setProfileData({...profileData, certifications: e.target.value})}
                  disabled={!isEditingProfile}
                  rows={2}
                />
              </div>
              <div>
                <Label>Languages</Label>
                <Input
                  value={profileData.languages}
                  onChange={(e) => setProfileData({...profileData, languages: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
              <div>
                <Label>Consultation Fee</Label>
                <Input
                  value={profileData.consultationFee}
                  onChange={(e) => setProfileData({...profileData, consultationFee: e.target.value})}
                  disabled={!isEditingProfile}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
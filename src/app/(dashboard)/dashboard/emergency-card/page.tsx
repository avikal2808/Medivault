'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { EmergencyCardData } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Phone, User, Users } from 'lucide-react';

const initialData: EmergencyCardData = {
  bloodType: 'O+',
  allergies: ['Peanuts', 'Penicillin'],
  medicalConditions: ['Asthma', 'Hypertension'],
  medications: ['Albuterol Inhaler (As-needed)', 'Lisinopril (10mg daily)'],
  contacts: [
    { id: '1', name: 'Jane Doe', phone: '123-456-7890', relationship: 'Spouse' },
    { id: '2', name: 'John Smith', phone: '098-765-4321', relationship: 'Father' },
  ],
};

export default function EmergencyCardPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [cardData, setCardData] = useState<EmergencyCardData>(initialData);
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically call a server action to save the data
    console.log('Saving data:', cardData);
    toast({
      title: 'Success!',
      description: 'Your emergency card has been updated.',
    });
    setIsEditing(false);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'allergies' || name === 'medicalConditions' || name === 'medications') {
      setCardData({ ...cardData, [name]: value.split(',').map(s => s.trim()) });
    } else {
      setCardData({ ...cardData, [name]: value });
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Emergency Card</CardTitle>
                <CardDescription>
                    Your critical medical information for emergencies.
                </CardDescription>
            </div>
            <Button onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? 'Cancel' : 'Edit'}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave}>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Medical Information */}
            <div className="space-y-6">
                <h3 className="text-lg font-semibold text-primary">Medical Details</h3>
                 <div>
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <Input id="bloodType" name="bloodType" value={cardData.bloodType} onChange={handleInputChange} disabled={!isEditing} />
                 </div>
                 <div>
                    <Label htmlFor="allergies">Allergies (comma-separated)</Label>
                    <Textarea id="allergies" name="allergies" value={cardData.allergies.join(', ')} onChange={handleInputChange} disabled={!isEditing} />
                 </div>
                 <div>
                    <Label htmlFor="medicalConditions">Medical Conditions (comma-separated)</Label>
                    <Textarea id="medicalConditions" name="medicalConditions" value={cardData.medicalConditions.join(', ')} onChange={handleInputChange} disabled={!isEditing} />
                 </div>
                 <div>
                    <Label htmlFor="medications">Medications (comma-separated)</Label>
                    <Textarea id="medications" name="medications" value={cardData.medications.join(', ')} onChange={handleInputChange} disabled={!isEditing} />
                 </div>
            </div>

            {/* Emergency Contacts */}
            <div className="space-y-6">
                <h3 className="text-lg font-semibold text-primary">Emergency Contacts</h3>
                <div className="space-y-4">
                {cardData.contacts.map((contact) => (
                    <div key={contact.id} className="p-4 border rounded-lg bg-background">
                        <div className="flex items-center gap-3 mb-2">
                          <User className="h-5 w-5 text-muted-foreground" />
                          <p className="font-semibold">{contact.name}</p>
                          <span className="text-sm text-muted-foreground">({contact.relationship})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-muted-foreground" />
                          <p>{contact.phone}</p>
                        </div>
                    </div>
                ))}
                </div>
            </div>
          </div>
          {isEditing && (
            <div className="mt-8 pt-4 border-t">
              <Button type="submit">Save Changes</Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

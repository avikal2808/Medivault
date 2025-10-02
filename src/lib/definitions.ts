export type MedicalRecord = {
  id: string;
  fileName: string;
  type: 'Lab Result' | 'Prescription' | 'Imaging' | 'Other';
  dateUploaded: string;
  url: string;
};

export type EmergencyContact = {
  id: string;
  name: string;
  phone: string;
  relationship: string;
};

export type EmergencyCardData = {
  bloodType: string;
  allergies: string[];
  medicalConditions: string[];
  medications: string[];
  contacts: EmergencyContact[];
};

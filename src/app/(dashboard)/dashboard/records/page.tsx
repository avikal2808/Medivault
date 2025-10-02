'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import type { MedicalRecord } from '@/lib/definitions';
import { Download, Upload } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const mockRecords: MedicalRecord[] = [
  {
    id: '1',
    fileName: 'blood_test_results.pdf',
    type: 'Lab Result',
    dateUploaded: '2023-10-26',
    url: '#',
  },
  {
    id: '2',
    fileName: 'x-ray_chest.dicom',
    type: 'Imaging',
    dateUploaded: '2023-10-20',
    url: '#',
  },
  {
    id: '3',
    fileName: 'prescription_amox.jpg',
    type: 'Prescription',
    dateUploaded: '2023-09-15',
    url: '#',
  },
  {
    id: '4',
    fileName: 'annual_checkup_summary.docx',
    type: 'Other',
    dateUploaded: '2023-08-01',
    url: '#',
  },
];

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>(mockRecords);
  const [isUploading, setIsUploading] = useState(false);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [recordType, setRecordType] =
    useState<MedicalRecord['type']>('Other');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedFile) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a file to upload.',
      });
      return;
    }

    setIsUploading(true);
    // Simulate API call for S3 pre-signed URL and upload
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Add new record to list
    const newRecord: MedicalRecord = {
      id: (records.length + 1).toString(),
      fileName: selectedFile.name,
      type: recordType,
      dateUploaded: new Date().toISOString().split('T')[0],
      url: '#', // In a real app, this would be the URL from the server
    };
    setRecords([newRecord, ...records]);

    setIsUploading(false);
    setOpen(false);
    setSelectedFile(null);
    setRecordType('Other');

    toast({
      title: 'Success!',
      description: 'Your medical record has been uploaded securely.',
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Medical Records</CardTitle>
            <CardDescription>
              Manage your uploaded medical documents.
            </CardDescription>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Upload Record
              </Button>
            </DialogTrigger>
            <DialogContent>
              <form onSubmit={handleUpload}>
                <DialogHeader>
                  <DialogTitle>Upload New Medical Record</DialogTitle>
                  <DialogDescription>
                    Select a file and assign a type to upload. This will be
                    stored securely.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="file" className="text-right">
                      File
                    </Label>
                    <Input
                      id="file"
                      type="file"
                      className="col-span-3"
                      required
                      onChange={handleFileChange}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">
                      Type
                    </Label>
                    <Select
                      value={recordType}
                      onValueChange={(
                        value: MedicalRecord['type']
                      ) => setRecordType(value)}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Lab Result">Lab Result</SelectItem>
                        <SelectItem value="Prescription">Prescription</SelectItem>
                        <SelectItem value="Imaging">Imaging</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isUploading}>
                    {isUploading ? 'Uploading...' : 'Upload'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date Uploaded</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium">
                  {record.fileName}
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{record.type}</Badge>
                </TableCell>
                <TableCell>{record.dateUploaded}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" asChild>
                    <a href={record.url} download>
                      <Download className="h-4 w-4" />
                    </a>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

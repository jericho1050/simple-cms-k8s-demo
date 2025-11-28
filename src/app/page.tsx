import { Patient } from '@/lib/types';
import PatientTable from '@/components/patient-table';
import AddPatientDialog from '@/components/add-patient-dialog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

async function getPatients(): Promise<Patient[]> {
  // In a real app, you'd use an absolute URL from an environment variable.
  // For this example, we construct a URL assuming the app runs on localhost:9002.
  const apiUrl = process.env.API_URL || 'http://localhost:9002';

  try {
    const res = await fetch(`${apiUrl}/api/patients`, {
      cache: 'no-store', // Ensure we always get the latest data
    });
    if (!res.ok) {
      console.error('Failed to fetch patients:', await res.text());
      return [];
    }
    return res.json();
  } catch (error) {
    console.error('Error fetching patients:', error);
    return [];
  }
}

export default async function Home() {
  const patients = await getPatients();

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Patient Management</h2>
          <p className="text-muted-foreground">
            View and manage patient records.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <AddPatientDialog />
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Patient List</CardTitle>
          <CardDescription>
            A comprehensive list of all patients in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PatientTable data={patients} />
        </CardContent>
      </Card>
    </div>
  );
}

import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { z } from 'zod';
import { patientSchema } from '@/lib/types';

const dataFilePath = path.join(process.cwd(), 'data', 'patients.json');

// Schema for validating incoming POST data (dates are strings)
const postPatientSchema = patientSchema.extend({
  dateOfBirth: z.string().datetime(),
  lastVisit: z.string().datetime(),
});

async function getPatients() {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      return []; // File doesn't exist, return empty array
    }
    throw error;
  }
}

export async function GET() {
  try {
    const patients = await getPatients();
    return NextResponse.json(patients);
  } catch (error) {
    console.error('Failed to read patient data:', error);
    return NextResponse.json({ message: 'Failed to read patient data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const validation = postPatientSchema.safeParse(json);

    if (!validation.success) {
      return NextResponse.json({ message: 'Invalid data', errors: validation.error.flatten().fieldErrors }, { status: 400 });
    }

    const patients = await getPatients();
    const newPatient = {
      ...validation.data,
      id: crypto.randomUUID(),
    };

    patients.push(newPatient);

    // Ensure directory exists
    await fs.mkdir(path.dirname(dataFilePath), { recursive: true });
    // Write data back to file
    await fs.writeFile(dataFilePath, JSON.stringify(patients, null, 2));

    return NextResponse.json(newPatient, { status: 201 });
  } catch (error) {
    console.error('Failed to save patient data:', error);
    return NextResponse.json({ message: 'Failed to save patient data' }, { status: 500 });
  }
}

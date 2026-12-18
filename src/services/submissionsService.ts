import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

export const SEMESTER_OPTIONS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
] as const;

export const INTEREST_AREA_OPTIONS = [
  'Community Service & Outreach',
  'Tree Plantation & Environment',
  'Cleanliness & Civic Drives',
  'Educational Awareness',
  'Health & Blood Donation Awareness',
] as const;

export type ApplicationStatus = 'pending' | 'reviewed' | 'approved';
export type ContactStatus = 'new' | 'resolved';

export interface VolunteerApplicationInput {
  fullName: string;
  email: string;
  department: string;
  semester: string;
  contactNumber: string;
  interestArea: string;
}

export interface VolunteerApplicationRecord extends VolunteerApplicationInput {
  id: string;
  status: ApplicationStatus;
  notes?: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactMessageRecord extends ContactMessageInput {
  id: string;
  status: ContactStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s]{10,15}$/;

export async function submitVolunteerApplication(
  input: VolunteerApplicationInput
): Promise<string> {
  const fullName = input.fullName.trim().slice(0, 100);
  const email = input.email.trim().slice(0, 120);
  const department = input.department.trim().slice(0, 100);
  const semester = input.semester.trim();
  const contactNumber = input.contactNumber.trim().slice(0, 15);
  const interestArea = input.interestArea.trim();

  if (fullName.length < 2) {
    throw new Error('Full name must be at least 2 characters.');
  }
  if (!EMAIL_PATTERN.test(email)) {
    throw new Error('Please enter a valid email address.');
  }
  if (department.length < 2) {
    throw new Error('Department must be at least 2 characters.');
  }
  if (!SEMESTER_OPTIONS.includes(semester as (typeof SEMESTER_OPTIONS)[number])) {
    throw new Error('Please select a valid semester.');
  }
  if (!PHONE_PATTERN.test(contactNumber)) {
    throw new Error('Please enter a valid 10-digit contact number.');
  }
  if (
    !INTEREST_AREA_OPTIONS.includes(
      interestArea as (typeof INTEREST_AREA_OPTIONS)[number]
    )
  ) {
    throw new Error('Please select a valid area of interest.');
  }

  const path = 'volunteerApplications';
  try {
    const docRef = await addDoc(collection(db, path), {
      fullName,
      email,
      department,
      semester,
      contactNumber,
      interestArea,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitContactMessage(
  input: ContactMessageInput
): Promise<string> {
  const name = input.name.trim().slice(0, 100);
  const email = input.email.trim().slice(0, 120);
  const subject = input.subject.trim().slice(0, 150);
  const message = input.message.trim().slice(0, 2000);

  if (name.length < 2) {
    throw new Error('Name must be at least 2 characters.');
  }
  if (!EMAIL_PATTERN.test(email)) {
    throw new Error('Please enter a valid email address.');
  }
  if (subject.length < 2) {
    throw new Error('Subject must be at least 2 characters.');
  }
  if (message.length < 10) {
    throw new Error('Message must be at least 10 characters.');
  }

  const path = 'contactMessages';
  try {
    const docRef = await addDoc(collection(db, path), {
      name,
      email,
      subject,
      message,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchVolunteerApplications(): Promise<
  VolunteerApplicationRecord[]
> {
  if (!auth.currentUser) return [];
  const path = 'volunteerApplications';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<VolunteerApplicationRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateVolunteerApplication(
  applicationId: string,
  status: ApplicationStatus,
  notes: string
): Promise<void> {
  const path = `volunteerApplications/${applicationId}`;
  try {
    await updateDoc(doc(db, 'volunteerApplications', applicationId), {
      status,
      notes: notes.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteVolunteerApplication(
  applicationId: string
): Promise<void> {
  const path = `volunteerApplications/${applicationId}`;
  try {
    await deleteDoc(doc(db, 'volunteerApplications', applicationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessageRecord[]> {
  if (!auth.currentUser) return [];
  const path = 'contactMessages';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<ContactMessageRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactMessageStatus(
  messageId: string,
  status: ContactStatus
): Promise<void> {
  const path = `contactMessages/${messageId}`;
  try {
    await updateDoc(doc(db, 'contactMessages', messageId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(messageId: string): Promise<void> {
  const path = `contactMessages/${messageId}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', messageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

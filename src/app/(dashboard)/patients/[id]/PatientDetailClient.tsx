"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Patient, Appointment, DoctorProfile, MedicalRecord } from "@prisma/client";
import { IoArrowBack, IoCreate, IoCalendarOutline, IoDocumentTextOutline } from "react-icons/io5";
import { updatePatient } from "@/lib/actions/patient";
import Link from "next/link";
import { useRouter } from "next/navigation";

type PopulatedAppointment = Appointment & {
  doctor: DoctorProfile;
  medicalRecord: MedicalRecord | null;
};

type Props = {
  patient: Patient & { appointments: PopulatedAppointment[] };
};

export function PatientDetailClient({ patient }: Props) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const router = useRouter();

  async function handleUpdate(formData: FormData) {
    await updatePatient(patient.id, formData);
    setIsEditModalOpen(false);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <Link
          href="/patients"
          className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <IoArrowBack className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Patient Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:col-span-1">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Personal Info</h2>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <IoCreate className="w-4 h-4" /> Edit
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-medium text-gray-900">{patient.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Date of Birth</p>
              <p className="font-medium text-gray-900">
                {new Date(patient.dateOfBirth).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Gender</p>
              <p className="font-medium text-gray-900">{patient.gender}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-medium text-gray-900">{patient.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Emergency Contact</p>
              <p className="font-medium text-gray-900">{patient.emergencyContact}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium text-gray-900">{patient.address}</p>
            </div>
          </div>
        </div>

        {/* Appointments & Medical History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Medical History & Appointments</h2>
          
          <div className="space-y-6">
            {patient.appointments.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No appointments or records found.</p>
            ) : (
              patient.appointments.map((apt) => (
                <div key={apt.id} className="border border-gray-100 rounded-lg p-5 bg-slate-50/50">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <IoCalendarOutline className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Dr. {apt.doctor.fullName}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        apt.status === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : apt.status === "SCHEDULED"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  {apt.medicalRecord ? (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 text-gray-700 font-medium mb-3">
                        <IoDocumentTextOutline className="w-5 h-5 text-purple-600" />
                        Medical Record
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-white p-4 rounded-lg border border-gray-100">
                        <div>
                          <p className="text-gray-500 mb-1">Diagnosis</p>
                          <p className="font-medium">{apt.medicalRecord.diagnosis}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Prescription</p>
                          <p className="font-medium">{apt.medicalRecord.prescription}</p>
                        </div>
                        <div className="md:col-span-2 mt-2">
                          <p className="text-gray-500 mb-1">Doctor's Notes</p>
                          <p className="text-gray-800 bg-slate-50 p-3 rounded">{apt.medicalRecord.notes}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-500 italic">No medical record added yet for this appointment.</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Patient Profile"
      >
        <form action={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input name="fullName" defaultValue={patient.fullName} required className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input type="date" name="dateOfBirth" defaultValue={new Date(patient.dateOfBirth).toISOString().split('T')[0]} required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select name="gender" defaultValue={patient.gender} required className="w-full px-4 py-2 border rounded-lg bg-white">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input name="phone" defaultValue={patient.phone} required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
              <input name="emergencyContact" defaultValue={patient.emergencyContact} required className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea name="address" defaultValue={patient.address} required rows={3} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

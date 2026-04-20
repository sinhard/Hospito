"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { DataTable } from "@/components/ui/DataTable";
import { Appointment, Patient, DoctorProfile, MedicalRecord } from "@prisma/client";
import { IoAdd, IoCheckmarkCircle, IoCloseCircle, IoDocumentText } from "react-icons/io5";
import { createAppointment, updateAppointmentStatus } from "@/lib/actions/appointment";
import { addMedicalRecord } from "@/lib/actions/medical-record";

type PopulatedAppointment = Appointment & {
  patient: Patient;
  doctor: DoctorProfile;
  medicalRecord: MedicalRecord | null;
};

type Props = {
  appointments: PopulatedAppointment[];
  patients: Patient[];
  doctors: DoctorProfile[];
  userRole: "ADMIN" | "DOCTOR";
};

export function AppointmentClient({ appointments, patients, doctors, userRole }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);

  const columns = [
    { header: "Date", accessorKey: "date", cell: (a: PopulatedAppointment) => new Date(a.date).toLocaleDateString() },
    { header: "Time", accessorKey: "time" },
    { header: "Patient", accessorKey: "patientId", cell: (a: PopulatedAppointment) => a.patient.fullName },
    { header: "Doctor", accessorKey: "doctorId", cell: (a: PopulatedAppointment) => `Dr. ${a.doctor.fullName}` },
    {
      header: "Status",
      accessorKey: "status",
      cell: (a: PopulatedAppointment) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${a.status === "COMPLETED"
            ? "bg-green-100 text-green-700"
            : a.status === "SCHEDULED"
              ? "bg-blue-100 text-blue-700"
              : "bg-red-100 text-red-700"
            }`}
        >
          {a.status}
        </span>
      ),
    },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (a: PopulatedAppointment) => (
        <div className="flex gap-2">
          {userRole === "ADMIN" && a.status === "SCHEDULED" && (
            <button
              onClick={() => updateAppointmentStatus(a.id, "CANCELLED")}
              className="text-red-600 hover:text-red-800"
              title="Cancel Appointment"
            >
              <IoCloseCircle className="w-5 h-5" />
            </button>
          )}
          {userRole === "DOCTOR" && a.status === "SCHEDULED" && !a.medicalRecord && (
            <button
              onClick={() => {
                setSelectedAppointmentId(a.id);
                setIsRecordModalOpen(true);
              }}
              className="text-purple-600 hover:text-purple-800 flex items-center gap-1 text-sm font-medium"
            >
              <IoDocumentText className="w-4 h-4" /> Add Record
            </button>
          )}
          {a.medicalRecord && (
            <span className="text-green-600 flex items-center gap-1 text-sm font-medium">
              <IoCheckmarkCircle className="w-4 h-4" /> Recorded
            </span>
          )}
        </div>
      ),
    },
  ];

  async function handleCreate(formData: FormData) {
    await createAppointment(formData);
    setIsModalOpen(false);
  }

  async function handleAddRecord(formData: FormData) {
    await addMedicalRecord(formData);
    setIsRecordModalOpen(false);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-500 mt-1">Schedule and manage patient appointments.</p>
        </div>
        {userRole === "ADMIN" && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors"
          >
            <IoAdd className="w-5 h-5" /> New Appointment
          </button>
        )}
      </div>

      <DataTable data={appointments} columns={columns} keyExtractor={(a) => a.id} />

      {/* Admin: Create Appointment Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Appointment">
        <form action={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
            <select name="patientId" required className="w-full px-4 py-2 border rounded-lg bg-white">
              <option value="">Select a patient...</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>{p.fullName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Doctor</label>
            <select name="doctorId" required className="w-full px-4 py-2 border rounded-lg bg-white">
              <option value="">Select a doctor...</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>Dr. {d.fullName} ({d.specialization})</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" name="date" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input type="time" name="time" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Schedule</button>
          </div>
        </form>
      </Modal>

      {/* Doctor: Add Medical Record Modal */}
      <Modal isOpen={isRecordModalOpen} onClose={() => setIsRecordModalOpen(false)} title="Add Medical Record">
        <form action={handleAddRecord} className="space-y-4">
          <input type="hidden" name="appointmentId" value={selectedAppointmentId || ""} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis</label>
            <input name="diagnosis" required className="w-full px-4 py-2 border rounded-lg" placeholder="E.g., Viral infection" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prescription</label>
            <textarea name="prescription" required rows={2} className="w-full px-4 py-2 border rounded-lg" placeholder="Medications to be prescribed..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Clinical Notes</label>
            <textarea name="notes" required rows={4} className="w-full px-4 py-2 border rounded-lg" placeholder="Detailed consultation notes..." />
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={() => setIsRecordModalOpen(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Save Record & Mark Completed</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

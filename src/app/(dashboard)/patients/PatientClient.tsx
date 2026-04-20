"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { DataTable } from "@/components/ui/DataTable";
import { Patient } from "@prisma/client";
import { IoAdd, IoEye, IoCreate } from "react-icons/io5";
import { createPatient } from "@/lib/actions/patient";
import Link from "next/link";

type PatientClientProps = {
  patients: Patient[];
};

export function PatientClient({ patients }: PatientClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredPatients = patients.filter((p) =>
    p.fullName.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { header: "Name", accessorKey: "fullName" },
    {
      header: "DOB",
      accessorKey: "dateOfBirth",
      cell: (p: Patient) => new Date(p.dateOfBirth).toLocaleDateString(),
    },
    { header: "Gender", accessorKey: "gender" },
    { header: "Phone", accessorKey: "phone" },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (p: Patient) => (
        <Link
          href={`/patients/${p.id}`}
          className="text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium"
        >
          <IoEye className="w-4 h-4" /> View Details
        </Link>
      ),
    },
  ];

  async function handleCreate(formData: FormData) {
    await createPatient(formData);
    setIsModalOpen(false);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Patients</h1>
          <p className="text-gray-500 mt-1">Manage patient records and information.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors"
        >
          <IoAdd className="w-5 h-5" /> Add Patient
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search patients by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-96 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <DataTable
        data={filteredPatients}
        columns={columns}
        keyExtractor={(p) => p.id}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Patient"
      >
        <form action={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input name="fullName" required className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input type="date" name="dateOfBirth" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select name="gender" required className="w-full px-4 py-2 border rounded-lg bg-white">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input name="phone" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
              <input name="emergencyContact" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea name="address" required rows={3} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save Patient
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

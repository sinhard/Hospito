"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { DataTable } from "@/components/ui/DataTable";
import { DoctorProfile, User } from "@prisma/client";
import { IoAdd } from "react-icons/io5";
import { createDoctor } from "@/lib/actions/doctor";

type DoctorWithUser = DoctorProfile & { user: User };

export function DoctorClient({ doctors }: { doctors: DoctorWithUser[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((d) =>
    d.fullName.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { header: "Name", accessorKey: "fullName" },
    { header: "Specialization", accessorKey: "specialization" },
    { header: "Phone", accessorKey: "phone" },
    {
      header: "Email",
      accessorKey: "userId",
      cell: (d: DoctorWithUser) => <span>{d.user.email}</span>,
    },
  ];

  async function handleCreate(formData: FormData) {
    await createDoctor(formData);
    setIsModalOpen(false);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Doctors</h1>
          <p className="text-gray-500 mt-1">Manage doctor profiles and system access.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors"
        >
          <IoAdd className="w-5 h-5" /> Add Doctor
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search doctors by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-96 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <DataTable
        data={filteredDoctors}
        columns={columns}
        keyExtractor={(d) => d.id}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Doctor"
      >
        <form action={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input name="fullName" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
              <input name="specialization" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" name="email" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" name="password" required className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input name="phone" required className="w-full px-4 py-2 border rounded-lg" />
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
              Save Doctor
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

import { verifySession } from "@/lib/auth";
import { db } from "@/lib/db";
import { IoPeople, IoMedkit, IoCalendar } from "react-icons/io5";

export default async function DashboardPage() {
  const session = await verifySession();

  const [patientCount, doctorCount, appointmentCount] = await Promise.all([
    db.patient.count(),
    db.doctorProfile.count(),
    db.appointment.count(),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center space-x-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
            <IoPeople className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Patients</p>
            <h3 className="text-2xl font-bold text-gray-900">{patientCount}</h3>
          </div>
        </div>

        {session?.role === "ADMIN" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center space-x-4">
            <div className="bg-green-100 text-green-600 p-3 rounded-lg">
              <IoMedkit className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Doctors</p>
              <h3 className="text-2xl font-bold text-gray-900">{doctorCount}</h3>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center space-x-4">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
            <IoCalendar className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Appointments</p>
            <h3 className="text-2xl font-bold text-gray-900">{appointmentCount}</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Welcome back!</h2>
        <p className="text-gray-600">
          You are signed in as {session?.role === "ADMIN" ? "Administrator" : "Doctor"}. Provide excellent care using the links in the sidebar to navigate to specific sections.
        </p>
      </div>
    </div>
  );
}

import { db } from "@/lib/db";
import { verifySession } from "@/lib/auth";
import { AppointmentClient } from "./AppointmentClient";
import { redirect } from "next/navigation";

export default async function AppointmentsPage() {
  const session = await verifySession();
  if (!session) redirect("/login");

  const [appointments, patients, doctors] = await Promise.all([
    db.appointment.findMany({
      where: session.role === "DOCTOR" ? { doctor: { userId: session.userId } } : undefined,
      include: {
        patient: true,
        doctor: true,
        medicalRecord: true,
      },
      orderBy: [{ date: "asc" }, { time: "asc" }],
    }),
    // Only Admin can create appointments so they need patient/doctor lists
    session.role === "ADMIN" ? db.patient.findMany({ orderBy: { fullName: "asc" } }) : Promise.resolve([]),
    session.role === "ADMIN" ? db.doctorProfile.findMany({ orderBy: { fullName: "asc" } }) : Promise.resolve([]),
  ]);

  return (
    <AppointmentClient
      appointments={appointments}
      patients={patients}
      doctors={doctors}
      userRole={session.role}
    />
  );
}

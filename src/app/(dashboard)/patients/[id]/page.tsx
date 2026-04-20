import { db } from "@/lib/db";
import { PatientDetailClient } from "./PatientDetailClient";
import { notFound } from "next/navigation";

export default async function PatientDetailPage({ params }: { params: { id: string } }) {
  const patient = await db.patient.findUnique({
    where: { id: params.id },
    include: {
      appointments: {
        include: {
          doctor: true,
          medicalRecord: true,
        },
        orderBy: { date: "desc" },
      },
    },
  });

  if (!patient) {
    notFound();
  }

  return <PatientDetailClient patient={patient} />;
}

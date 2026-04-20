import { db } from "@/lib/db";
import { PatientClient } from "./PatientClient";

export default async function PatientsPage() {
  const patients = await db.patient.findMany({
    orderBy: { createdAt: "desc" },
  });

  return <PatientClient patients={patients} />;
}

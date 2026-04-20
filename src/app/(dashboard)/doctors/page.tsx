import { db } from "@/lib/db";
import { DoctorClient } from "./DoctorClient";

export default async function DoctorsPage() {
  const doctors = await db.doctorProfile.findMany({
    include: {
      user: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return <DoctorClient doctors={doctors} />;
}

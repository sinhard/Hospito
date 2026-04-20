const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create Admin User
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@hospito.com" },
    update: {},
    create: {
      email: "admin@hospito.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Create Sample Doctor
  const doctorPassword = await bcrypt.hash("doctor123", 10);
  const doctorUser = await prisma.user.upsert({
    where: { email: "doctor@hospito.com" },
    update: {},
    create: {
      email: "doctor@hospito.com",
      password: doctorPassword,
      role: "DOCTOR",
      doctor: {
        create: {
          fullName: "Sarah Jenkins",
          specialization: "Cardiology",
          phone: "+1 555-0198",
        },
      },
    },
  });

  // Create Sample Patient
  const patient = await prisma.patient.create({
    data: {
      fullName: "John Doe",
      dateOfBirth: new Date("1985-06-15"),
      gender: "Male",
      phone: "+1 555-0200",
      address: "123 Elm Street, Springfield",
      emergencyContact: "Jane Doe (+1 555-0201)",
    },
  });

  console.log("Database seeded successfully");
  console.log("Admin credentials: admin@hospito.com / admin123");
  console.log("Doctor credentials: doctor@hospito.com / doctor123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

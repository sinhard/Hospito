# Hospito - Hospital Management System

A full-stack, enterprise-grade Hospital Management System (MVP) built specifically designed with role-based access logic for both Administrators and Clinical Doctors.

## Tech Stack
- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: PostgreSQL
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Authentication**: Custom JWT HttpOnly cookies with `jose` + `bcryptjs`
- **Icons**: `react-icons`

## Features
- **Secure Role-Based Workflows**: Separate, secure application layers mapped directly to user authorization (ADMIN vs. DOCTOR).
- **Patient Management**: Full CRUD capability for patient records. Read-only permissions for doctors; creation and deletion isolated strictly to Admins.
- **Doctor Registration**: Administrators can onboard clinical staff directly into the platform.
- **Clinic Appointments**: Create, list, schedule, and assign cross-functional medical appointments using patient-doctor assignments.
- **Digital Medical Records**: Secure entry interface specifically for clinics and recorded encounters. Includes tracking logic to verify diagnosis, prescriptions, and custom medical notes interactively.

## Getting Started

First, make sure you configure your `.env` connection correctly locally:

```env
DATABASE_URL="postgresql://postgres:REPLACE_URL_HERE?schema=public"
JWT_SECRET="YOUR_SECURE_JWT_STRING"
```

Then, initialize and seed your database structure:

```bash
# Install packages
npm install

# Push Prisma Database Map
npx prisma db push

# Generate Prisma Types
npx prisma generate

# Seed Database with Dummy Data
npx prisma db seed
```

Finally, launch the local development server:

```bash
npm run dev
```

The application will be running natively at [http://localhost:3000](http://localhost:3000).

### Seed Data
For testing, use the following credentials provided by the initial database seed:

**Admin Access:**
- Email: `admin@hospito.com`
- Password: `admin123`

**Doctor Access:**
- Email: `doctor@hospito.com`
- Password: `doctor123`

## License
MIT License

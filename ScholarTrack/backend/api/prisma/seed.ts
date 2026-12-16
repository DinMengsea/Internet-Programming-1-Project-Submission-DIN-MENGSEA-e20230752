
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';
import 'dotenv/config';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Hash passwords before saving them
  const adminPassword = await bcrypt.hash('Admin123!', 10);
  const studentPassword = await bcrypt.hash('Student123!', 10);

  // Create an admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@scholartrack.com' },
    update: {},
    create: {
      fullName: 'ScholarTrack Admin',
      email: 'admin@scholartrack.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create students
  const student1 = await prisma.user.upsert({
    where: { email: 'student1@example.com' },
    update: {},
    create: {
      fullName: 'Dara Student',
      email: 'student1@example.com',
      password: studentPassword,
      role: 'STUDENT',
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: 'student2@example.com' },
    update: {},
    create: {
      fullName: 'Sokha Student',
      email: 'student2@example.com',
      password: studentPassword,
      role: 'STUDENT',
    },
  });

  // Create opportunities
  const mext = await prisma.opportunity.upsert({
    where: { id: 'opp-mext' },
    update: {},
    create: {
      id: 'opp-mext',
      title: 'MEXT Scholarship',
      provider: 'Japanese Government',
      category: 'SCHOLARSHIP',
      country: 'Japan',
      description: 'A scholarship for international students to study in Japan.',
      funding: 'Full tuition, monthly stipend, and airfare.',
      fundingType: 'FULLY_FUNDED',
      deadline: new Date('2027-05-15'),
      studyLevel: ['Bachelor', 'Master', 'PhD'],
      fieldOfStudy: ['Engineering', 'Science', 'Technology'],
      imageUrl: '/images/scholarships/MEXT.jpg',
      eligibility: ['International students', 'Meet academic requirements'],
      benefits: ['Tuition coverage', 'Monthly stipend', 'Airfare'],
    },
  });

  const chevening = await prisma.opportunity.upsert({
    where: { id: 'opp-chevening' },
    update: {},
    create: {
      id: 'opp-chevening',
      title: 'Chevening Scholarship',
      provider: 'UK Government',
      category: 'SCHOLARSHIP',
      country: 'United Kingdom',
      description: 'A scholarship for future leaders to study in the United Kingdom.',
      funding: 'Tuition fees, living allowance, and travel costs.',
      fundingType: 'FULLY_FUNDED',
      deadline: new Date('2027-11-01'),
      studyLevel: ['Master'],
      fieldOfStudy: ['All fields'],
      imageUrl: '/images/scholarships/Chevening.jpg',
      eligibility: ['Meet work experience requirements', 'Return to home country'],
      benefits: ['Tuition fees', 'Living allowance', 'Travel costs'],
    },
  });

  // Create applications
  await prisma.application.upsert({
    where: { id: 'app-001' },
    update: {},
    create: {
      id: 'app-001',
      userId: student1.id,
      opportunityId: mext.id,
      motivation: 'I want to study engineering and develop my skills.',
      status: 'SUBMITTED',
      submittedAt: new Date(),
    },
  });

  await prisma.application.upsert({
    where: { id: 'app-002' },
    update: {},
    create: {
      id: 'app-002',
      userId: student2.id,
      opportunityId: chevening.id,
      motivation: 'I want to develop leadership skills through postgraduate study.',
      status: 'DRAFT',
    },
  });

  // Create saved opportunities
  await prisma.savedOpportunity.upsert({
    where: {
      userId_opportunityId: {
        userId: student1.id,
        opportunityId: chevening.id,
      },
    },
    update: {},
    create: {
      userId: student1.id,
      opportunityId: chevening.id,
    },
  });

  console.log('ScholarTrack database seeded successfully!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

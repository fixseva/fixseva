import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Clear existing to avoid unique constraint on re-seed
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.service.deleteMany();
  await prisma.user.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.siteContent.deleteMany();

  // Create Users
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@fixseva.com',
      password: 'hashed_password_123', // In real app, this should be bcrypt hashed
      role: 'ADMIN',
    },
  });

  const tech = await prisma.user.create({
    data: {
      name: 'Ram Kumar',
      email: 'tech1@fixseva.com',
      password: 'hashed_password_123',
      role: 'TECHNICIAN',
    },
  });

  // Create Services
  const acService = await prisma.service.create({
    data: {
      name: 'AC Servicing & Repair',
      category: 'AC',
      basePrice: 499,
      description: 'Complete inspection, filter cleaning, and gas check.',
    },
  });

  const roService = await prisma.service.create({
    data: {
      name: 'RO Water Purifier Repair',
      category: 'RO',
      basePrice: 299,
      description: 'Filter replacement and leakage check.',
    },
  });

  const plmbService = await prisma.service.create({
    data: {
      name: 'Plumbing Works',
      category: 'Plumbing',
      basePrice: 199,
      description: 'Fixing leaks, blockages, and new fittings.',
    },
  });

  const elecService = await prisma.service.create({
    data: {
      name: 'Electrical Repairs',
      category: 'Electrical',
      basePrice: 149,
      description: 'Switchboard repair, wiring, and fan installation.',
    },
  });

  // Create Sample Customer
  const customer = await prisma.customer.create({
    data: {
      name: 'Rahul Sharma',
      phone: '9876543210',
      address: 'B-Block, Green Valley Apartments',
    }
  });

  // Create Sample Booking
  await prisma.booking.create({
    data: {
      customerId: customer.id,
      address: 'B-Block, Green Valley Apartments',
      date: '2026-04-10',
      timeSlot: 'Morning (9 AM - 12 PM)',
      status: 'Assigned',
      serviceId: acService.id,
      technicianId: tech.id,
    },
  });

  console.log('Database seeded successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

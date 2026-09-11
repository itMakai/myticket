import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashPassword = async (password) => bcrypt.hash(password, 12);

  // Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@myticket.com' },
    update: {},
    create: {
      email: 'admin@myticket.com',
      name: 'System Admin',
      password: await hashPassword('Admin@123'),
      role: 'ADMIN'
    }
  });

  const organizer = await prisma.user.upsert({
    where: { email: 'organizer@myticket.com' },
    update: {},
    create: {
      email: 'organizer@myticket.com',
      name: 'Event Organizer',
      password: await hashPassword('Organizer@123'),
      role: 'ORGANIZER'
    }
  });

  const attendee = await prisma.user.upsert({
    where: { email: 'attendee@myticket.com' },
    update: {},
    create: {
      email: 'attendee@myticket.com',
      name: 'Regular Attendee',
      password: await hashPassword('Attendee@123'),
      role: 'ATTENDEE'
    }
  });

  // Events
  const event1 = await prisma.event.create({
    data: {
      organizerId: organizer.id,
      title: 'Tech Conference 2024',
      description: 'Annual tech conference',
      category: 'Technology',
      venue: 'KICC',
      address: 'Harambee Avenue',
      city: 'Nairobi',
      startDate: new Date('2024-12-01T09:00:00Z'),
      endDate: new Date('2024-12-02T17:00:00Z'),
      status: 'PUBLISHED',
      isFree: false,
      maxCapacity: 1000,
      ticketTypes: {
        create: [
          { name: 'Early Bird', price: 1500, quantity: 200 },
          { name: 'Regular', price: 3000, quantity: 800 }
        ]
      }
    }
  });

  const event2 = await prisma.event.create({
    data: {
      organizerId: organizer.id,
      title: 'Music Festival',
      description: 'Local music festival',
      category: 'Entertainment',
      venue: 'Ngong Racecourse',
      address: 'Ngong Road',
      city: 'Nairobi',
      startDate: new Date('2024-11-15T14:00:00Z'),
      endDate: new Date('2024-11-16T02:00:00Z'),
      status: 'PUBLISHED',
      isFree: false,
      maxCapacity: 5000,
      ticketTypes: {
        create: [
          { name: 'VIP', price: 5000, quantity: 500 },
          { name: 'Regular', price: 1500, quantity: 4500 }
        ]
      }
    }
  });

  const event3 = await prisma.event.create({
    data: {
      organizerId: organizer.id,
      title: 'Startup Meetup',
      description: 'Networking event for startups',
      category: 'Business',
      venue: 'iHub',
      address: 'Kilimani',
      city: 'Nairobi',
      startDate: new Date('2024-10-20T17:00:00Z'),
      endDate: new Date('2024-10-20T20:00:00Z'),
      status: 'PUBLISHED',
      isFree: true,
      maxCapacity: 100,
      ticketTypes: {
        create: [
          { name: 'General Admission', price: 0, quantity: 100 }
        ]
      }
    }
  });

  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

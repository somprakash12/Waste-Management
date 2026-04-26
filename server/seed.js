// ============================================================
//  server/seed.js  –  Seed the database with sample data
//  Run with: node server/seed.js
// ============================================================

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const path     = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const User   = require('./models/User');
const Report = require('./models/Report');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Report.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // ── Create sample users ──
    const adminUser = await User.create({
      name:     'Admin Kumar',
      email:    'admin@demo.com',
      password: 'admin123',    // Will be auto-hashed by pre-save hook
      role:     'admin'
    });

    const user1 = await User.create({
      name:     'Rahul Sharma',
      email:    'user@demo.com',
      password: 'demo123',
      role:     'user'
    });

    const user2 = await User.create({
      name:     'Priya Patel',
      email:    'priya@demo.com',
      password: 'demo123',
      role:     'user'
    });

    console.log('👤 Created 3 sample users');

    // ── Create sample reports ──
    const reports = [
      {
        user: user1._id, userName: user1.name,
        wasteType: 'Dry Waste',
        location: 'Near Gate 3, Sector 5, Delhi',
        description: 'Large pile of plastic bottles and cardboard.',
        status: 'Completed',
        adminNote: 'Cleaned on 15 Jan. Crew dispatched.',
        createdAt: new Date('2024-01-14T10:00:00Z')
      },
      {
        user: user1._id, userName: user1.name,
        wasteType: 'Wet Waste',
        location: 'Main Market, Block B, Pune',
        description: 'Rotting vegetables and food waste near the temple.',
        status: 'In Progress',
        adminNote: 'Scheduled for pickup tomorrow.',
        createdAt: new Date('2024-01-20T08:30:00Z')
      },
      {
        user: user2._id, userName: user2.name,
        wasteType: 'Hazardous Waste',
        location: 'Industrial Area, Phase 2, Noida',
        description: 'Chemical drums dumped illegally on street.',
        status: 'Pending',
        adminNote: '',
        createdAt: new Date('2024-01-22T14:15:00Z')
      },
      {
        user: user2._id, userName: user2.name,
        wasteType: 'E-Waste',
        location: 'Old Town, Bhopal',
        description: 'Old televisions and computers abandoned.',
        status: 'Pending',
        adminNote: '',
        createdAt: new Date('2024-01-23T11:00:00Z')
      },
      {
        user: user1._id, userName: user1.name,
        wasteType: 'Medical Waste',
        location: 'Near City Hospital, Ahmedabad',
        description: 'Syringes and bandages dumped outside.',
        status: 'Completed',
        adminNote: 'Disposed safely by certified team.',
        createdAt: new Date('2024-01-10T09:00:00Z')
      }
    ];

    await Report.insertMany(reports);
    console.log('📋 Created 5 sample reports');

    console.log('\n🎉 Seed complete! Use these credentials to test:');
    console.log('   Admin: admin@demo.com / admin123');
    console.log('   User:  user@demo.com  / demo123');
    console.log('   User:  priya@demo.com / demo123');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seed();

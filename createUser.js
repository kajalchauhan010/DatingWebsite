// // createUser.js
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const bcrypt = require('bcryptjs');
// const User = require('./models/User');

// dotenv.config();

// mongoose.connect(process.env.MONGO_URI).then(async () => {
//   const hashedPassword = await bcrypt.hash('123456', 10);

//   const user = new User({
//     email: 'admin@example.com',
//     password: hashedPassword
//   });

//   await user.save();
//   console.log('User created');
//   mongoose.disconnect();
// });




// new adding seed for admin and superadmin
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

async function seedUsers() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear previous users (optional)
  await User.deleteMany({});
  console.log('Old users removed');

  const users = [];

  // 1 Superadmin
  const superadminPassword = await bcrypt.hash('superadmin123', 10);
  users.push({
    email: 'superadmin@example.com',
    password: superadminPassword,
    role: 'superadmin'
  });

  // 1 Admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  users.push({
    email: 'admin@example.com',
    password: adminPassword,
    role: 'admin'
  });

  // 30 Users
  for (let i = 1; i <= 30; i++) {
    const hashed = await bcrypt.hash(`user${i}pass`, 10);
    users.push({
      email: `user${i}@example.com`,
      password: hashed,
      role: 'agent'
    });
  }

  await User.insertMany(users);
  console.log('Users seeded successfully');
  mongoose.disconnect();
}

seedUsers();

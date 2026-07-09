'use strict';

/**
 * make-admin.js — Promote any user to admin role.
 * 
 * Usage:
 *   node make-admin.js your@email.com
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('./src/models/User');

const email = process.argv[2];

if (!email) {
  console.error('❌ Usage: node make-admin.js <email>');
  process.exit(1);
}

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  const user = await User.findOneAndUpdate(
    { email },
    { role: 'admin' },
    { new: true }
  );

  if (!user) {
    console.error(`❌ No user found with email: ${email}`);
    process.exit(1);
  }

  console.log(`✅ Done! ${user.name} (${user.email}) is now an admin.`);
  process.exit(0);
})();

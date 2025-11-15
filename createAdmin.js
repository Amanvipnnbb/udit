import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from '../models/User.js';

const run = async ()=>{
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_EMAIL||'admin@tikaden.com';
  const pwd = process.env.ADMIN_PWD||'Admin@123';
  const exists = await User.findOne({ email });
  if(exists){ console.log('Admin exists'); process.exit(0); }
  const hashed = await bcrypt.hash(pwd,12);
  const u = new User({ name:'Admin', email, password:hashed, role:'admin' });
  await u.save();
  console.log('Admin created:', email);
  process.exit(0);
};
run().catch(e=>{ console.error(e); process.exit(1); });

import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router = express.Router();

router.post('/register', async (req,res)=>{
  const { name,email,password } = req.body;
  if(!email||!password) return res.status(400).json({ error:'Email and password required' });
  const exists = await User.findOne({ email });
  if(exists) return res.status(400).json({ error:'Email exists' });
  const hashed = await bcrypt.hash(password,12);
  const u = new User({ name, email, password: hashed });
  await u.save();
  res.json({ ok:true });
});

router.post('/login', async (req,res)=>{
  const { email,password } = req.body;
  const u = await User.findOne({ email });
  if(!u) return res.status(401).json({ error:'Invalid' });
  const ok = await bcrypt.compare(password, u.password);
  if(!ok) return res.status(401).json({ error:'Invalid' });
  const token = jwt.sign({ id:u._id, role:u.role, email:u.email }, process.env.JWT_SECRET, { expiresIn:'7d' });
  res.json({ token });
});

export default router;

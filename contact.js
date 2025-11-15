import express from 'express';
import Contact from '../models/Contact.js';
const router = express.Router();

router.post('/', async (req,res)=>{
  const { name,email,message } = req.body;
  if(!email||!message) return res.status(400).json({ error:'Invalid' });
  const c = new Contact({ name,email,message });
  await c.save();
  res.json({ ok:true });
});

export default router;

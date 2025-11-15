import express from 'express';
import jwtMiddleware from '../utils/jwtMiddleware.js';
import Blog from '../models/Blog.js';
import Contact from '../models/Contact.js';
const router = express.Router();

router.get('/stats', jwtMiddleware, async (req,res)=>{
  if(req.user.role!=='admin') return res.status(403).json({ error:'Forbidden' });
  const users = await (await import('../models/User.js')).default.countDocuments();
  const blogs = await Blog.countDocuments();
  const contacts = await Contact.countDocuments();
  res.json({ users, blogs, contacts });
});

router.post('/blog', jwtMiddleware, async (req,res)=>{
  if(req.user.role!=='admin') return res.status(403).json({ error:'Forbidden' });
  const { title, slug, content, isPublic } = req.body;
  const b = await Blog.findOneAndUpdate({ slug }, { title, content, isPublic }, { upsert:true, new:true });
  res.json({ ok:true, blog: b });
});

router.delete('/blog/:slug', jwtMiddleware, async (req,res)=>{
  if(req.user.role!=='admin') return res.status(403).json({ error:'Forbidden' });
  await Blog.findOneAndDelete({ slug: req.params.slug });
  res.json({ ok:true });
});

router.get('/contacts', jwtMiddleware, async (req,res)=>{
  if(req.user.role!=='admin') return res.status(403).json({ error:'Forbidden' });
  const c = await Contact.find().sort({ createdAt:-1 });
  res.json(c);
});

export default router;

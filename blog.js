import express from 'express';
import Blog from '../models/Blog.js';
const router = express.Router();

router.get('/', async (req,res)=>{
  const list = await Blog.find({ isPublic:true }).sort({ createdAt:-1 });
  res.json(list);
});

router.get('/:slug', async (req,res)=>{
  const b = await Blog.findOne({ slug: req.params.slug, isPublic:true });
  if(!b) return res.status(404).json({ error:'Not found' });
  res.json(b);
});

export default router;

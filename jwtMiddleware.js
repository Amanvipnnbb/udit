import jwt from 'jsonwebtoken';
export default function(req,res,next){
  const h = req.headers['authorization'];
  if(!h) return res.status(401).json({ error:'No token' });
  const token = h.split(' ')[1];
  try{ const dec = jwt.verify(token, process.env.JWT_SECRET); req.user = dec; next(); }
  catch(e){ return res.status(401).json({ error:'Invalid token' }); }
}

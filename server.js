import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: '*' } });

import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import blogRoutes from './routes/blog.js';
import contactRoutes from './routes/contact.js';
import uploadRoutes from './routes/upload.js';

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/upload', uploadRoutes);

io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('message', data => io.emit('message', data));
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI).then(()=>{
  console.log('Mongo connected');
  server.listen(PORT, ()=> console.log('Server running on', PORT));
}).catch(e=>{ console.error('Mongo connect error', e); process.exit(1); });

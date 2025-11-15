import mongoose from 'mongoose';
const BlogSchema = new mongoose.Schema({
  title:String, slug:{type:String, unique:true}, content:String, isPublic:{type:Boolean, default:true}, createdAt:{ type:Date, default: Date.now }
});
export default mongoose.model('Blog', BlogSchema);

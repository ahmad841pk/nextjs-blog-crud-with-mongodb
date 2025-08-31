import mongoose from 'mongoose';
const BlogSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
    },
    excerpt: { type: String },
    content: { type: String },
    date: {
      type: Date,
      default: Date.now,
    },
    coverImage: String,
    ogImage: String,
    updatedAt: {
      type: Date,
      default: Date.now,
    },
    author: {
      name: { type: String },
      picture: { type: String,
        default: "/assets/blog/authors/jj.jpeg"
       },
    },
    createdBy: { type: String }
  });
  
  export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
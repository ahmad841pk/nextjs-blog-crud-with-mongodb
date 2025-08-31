import dbConnect from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function PUT(request, { params }) {
  await dbConnect();
  const body = await request.json();
  const { id } = params;
  const blog = await Blog.findByIdAndUpdate(id, body, { new: true, runValidators: true });
  if (!blog) {
    return Response.json({ success: false }, { status: 400 });
  }
  return Response.json({ success: true, data: blog });
}

export async function DELETE(request, { params }) {
  await dbConnect();
  const { id } = params;
  const deletedBlog = await Blog.deleteOne({ _id: id });
  if (!deletedBlog) {
    return Response.json({ success: false }, { status: 400 });
  }
  return Response.json({ success: true, data: {} });
}

export async function GET(request, { params }) {
  await dbConnect();
  const { id } = params;
  const blog = await Blog.findById(id);
  if (!blog) {
    return Response.json({ success: false }, { status: 400 });
  }
  return Response.json({ success: true, data: blog });
}
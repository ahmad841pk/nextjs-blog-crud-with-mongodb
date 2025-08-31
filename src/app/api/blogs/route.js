import dbConnect from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function GET() {
  await dbConnect();
  const blogs = await Blog.find({});
  return Response.json({ success: true, data: blogs });
}

export async function POST(request) {
  await dbConnect();
  const body = await request.json();
  const blog = await Blog.create(body);
  return Response.json({ success: true, data: blog }, { status: 201 });
}



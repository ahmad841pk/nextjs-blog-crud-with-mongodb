import { notFound } from "next/navigation";
import { headers } from "next/headers";
import markdownToHtml from "@/lib/markdownToHtml";
import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { PostBody } from "@/app/_components/post-body";
import { PostHeader } from "@/app/_components/post-header";
import { use } from "react";

export const dynamic = "force-dynamic";

export default async function Post({ params }:  any) {
  const props = await params
  const headersList = await headers();
  const host = headersList.get("host") ?? "localhost:3000";
  const protocol = headersList.get("x-forwarded-proto") ?? "http";
  const apiUrl = `${protocol}://${host}/api/blogs/${params.slug}`;

  const res = await fetch(apiUrl, { cache: "no-store" });
  if (!res.ok) {
    return notFound();
  }
  console.log("ahmad",res)
  const json = await res.json();
  const post = json?.data;
  if (!post) {
    return notFound();
  }
  // return <div>{post.title}</div>;

  const content = await markdownToHtml(post.content || "");

  return (
    <main>
      <Container>
        <Header />
        <article className="mb-32">
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
          />
          <PostBody content={content} />
        </article>
      </Container>
    </main>
  );
}

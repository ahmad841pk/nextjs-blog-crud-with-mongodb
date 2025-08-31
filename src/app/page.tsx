import Container from "@/app/_components/container";
import { HeroPost } from "@/app/_components/hero-post";
import { Intro } from "@/app/_components/intro";
import { MoreStories } from "@/app/_components/more-stories";
import { getAllPosts } from "@/lib/api";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function Index() {
  const allPosts = getAllPosts();
  
  const headersList = await headers();
  const host = headersList.get("host") ?? "localhost:3000";
  const protocol = headersList.get("x-forwarded-proto") ?? "http";
  const apiUrl = `${protocol}://${host}/api/blogs`;

  const response = await fetch(apiUrl, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });
  const allBlogs = await response.json();

console.log(allBlogs.data,"allBlogs");
  const heroPost = allBlogs.data[0];

  const morePosts = allPosts.slice(1);

  return (
    <main>
      <Container>
        <Intro />
        <HeroPost
          title={heroPost.title}
          coverImage={heroPost.coverImage}
          date={heroPost.date}
          author={heroPost.author}
          slug={heroPost.slug}
          id={heroPost._id}
          excerpt={heroPost.excerpt}
        />
        {morePosts.length > 0 && <MoreStories posts={allBlogs.data.slice(1)} />}
      </Container>
    </main>
  );
}

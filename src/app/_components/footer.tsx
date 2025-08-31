"use client";

import Container from "@/app/_components/container";
import React, { useEffect, useState } from "react";
import Modal from "@/app/_components/modal";
import { usePathname, useRouter } from "next/navigation";

export function Footer() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingBlog, setIsLoadingBlog] = useState(false);
  const [formValues, setFormValues] = useState({
    title: "",
    excerpt: "",
    ogImage: "",
    coverImage: "",
    author: {
      name: "",
      picture: "/assets/blog/authors/jj.jpeg",
    },
    content: "",
  });

  const pathname = usePathname();
  const blogIdentifier = pathname && pathname.startsWith("/posts/") ? pathname.split("/posts/")[1] : null;
  const isEditMode = Boolean(blogIdentifier);

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    if (name.includes(".")) {
      const [parentKey, childKey] = name.split(".");
      setFormValues((prev) => ({
        ...prev,
        [parentKey]: {
          ...(prev as any)[parentKey],
          [childKey]: value,
        },
      }));
    } else {
      setFormValues((prev) => ({ ...prev, [name]: value }));
    }
  }

  useEffect(() => {
    async function loadBlog() {
      if (!isModalOpen || !isEditMode || !blogIdentifier) return;
      setIsLoadingBlog(true);
      try {
        const res = await fetch(`/api/blogs/${blogIdentifier}`, { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          const b = json?.data;
          if (b) {
            setFormValues({
              title: b.title ?? "",
              excerpt: b.excerpt ?? "",
              ogImage: b.ogImage ?? "",
              coverImage: b.coverImage ?? "",
              author: {
                name: b.author?.name ?? "",
                picture: b.author?.picture ?? "/assets/blog/authors/jj.jpeg",
              },
              content: b.content ?? "",
            });
          }
        }
      } finally {
        setIsLoadingBlog(false);
      }
    }
    loadBlog();
  }, [isModalOpen, isEditMode, blogIdentifier]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const payload: any = JSON.parse(JSON.stringify(formValues));
      if (payload?.author?.picture === "") {
        delete payload.author.picture;
        if (Object.keys(payload.author).length === 0) delete payload.author;
      }

      const url = isEditMode && blogIdentifier ? `/api/blogs/${blogIdentifier}` : "/api/blogs";
      const method = isEditMode && blogIdentifier ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      console.log(response);
      if (!response.ok) {
        throw new Error(isEditMode ? "Failed to update blog" : "Failed to create blog");
      }
      setFormValues({ title: "", excerpt: "", ogImage: "", coverImage: "", author: { name: "", picture: "/assets/blog/authors/jj.jpeg" }, content: "" });
      closeModal();
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function deleteBlog() {
    setIsSubmitting(true);
    const response = await fetch(`/api/blogs/${blogIdentifier}`, { method: "DELETE" });
    console.log(response);
    if (response.ok) {
      router.refresh();
      router.push("/");
    }
    setIsSubmitting(false);
  }

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 dark:bg-slate-800">
      <Container>
        <div className="py-28 flex flex-col lg:flex-row items-center">
          <h3 className="text-4xl lg:text-[2.5rem] font-bold tracking-tighter leading-tight text-center lg:text-left mb-10 lg:mb-0 lg:pr-4 lg:w-1/2">
            Dynamically Generated with Next.js.
          </h3>
          <div className="flex flex-col lg:flex-row justify-center items-center lg:pl-4 lg:w-1/2">
            <button
              type="button"
              onClick={openModal}
              className="mx-3 bg-black hover:bg-white hover:text-black border border-black text-white font-bold py-3 px-12 lg:px-8 duration-200 transition-colors mb-6 lg:mb-0"
            >
             {isEditMode ? "Edit Blog" : "Add New Blog"}
            </button>
            {
              isEditMode && <button
              type="button"
              onClick={deleteBlog}
              className="mx-3 bg-black hover:bg-white hover:text-black border border-black text-white font-bold py-3 px-12 lg:px-8 duration-200 transition-colors mb-6 lg:mb-0"
            >
             {isSubmitting ? "Deleting..." : "Delete Blog"}
            </button>}
          </div>
        </div>
        <Modal isOpen={isModalOpen} onClose={closeModal} title={isEditMode ? "Edit Blog" : "Add New Blog"}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isEditMode && isLoadingBlog ? (
              <div className="text-sm text-neutral-600 dark:text-neutral-300">Loading blog...</div>
            ) : null}
            <div className="grid gap-4">
              <label className="grid gap-1">
                <span className="text-sm font-medium">Title</span>
                <input
                  name="title"
                  value={formValues.title}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-white"
                  placeholder="Enter title"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Short Description</span>
                <textarea
                  name="excerpt"
                  value={formValues.excerpt}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-white"
                  placeholder="Enter short description"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Content</span>
                <textarea
                  name="content"
                  value={formValues.content}
                  onChange={handleChange}
                  rows={7}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-white"
                  placeholder="Enter content"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Cover Image URL</span>
                <input
                  name="coverImage"
                  value={formValues.coverImage}
                  onChange={handleChange}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-white"
                  placeholder="https://example.com/image.jpg"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">OG Image URL</span>
                <input
                  name="ogImage"
                  value={formValues.ogImage}
                  onChange={handleChange}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-white"
                  placeholder="https://example.com/image.jpg"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm font-medium">Author Name</span>
                <input
                  name="author.name"
                  value={formValues.author.name}
                  onChange={handleChange}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-white"
                  placeholder="Your name"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm hover:bg-neutral-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-60"
              >
                {isSubmitting ? (isEditMode ? "Updating..." : "Saving...") : (isEditMode ? "Update" : "Save")}
              </button>
            </div>
          </form>
        </Modal>
      </Container>
    </footer>
  );
}

export default Footer;

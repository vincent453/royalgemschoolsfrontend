import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Foooter";

const API = import.meta.env.VITE_API_URL || "https://royalgemschoolsbackend.vercel.app";

const BlogPost = () => {
  const { slugOrId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(`${API}/api/blog/${encodeURIComponent(slugOrId)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Could not load this blog post.");
        setPost(data.post ?? data.blog ?? data);
      } catch (err) {
        setError(err.message || "Could not load this blog post.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slugOrId]);

  return (
    <div className="min-h-screen bg-[#f8f6fa]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#702b70] transition hover:text-[#f056f0]">
          ← All news and events
        </Link>
        {loading ? (
          <div className="rounded-2xl border border-[#ebe6ef] bg-white p-10 text-center text-slate-500">Loading news story...</div>
        ) : error ? (
          <div role="alert" className="rounded-2xl border border-red-100 bg-white p-10 text-center text-red-600">{error}</div>
        ) : post ? (
          <article className="overflow-hidden rounded-[1.75rem] border border-[#ebe6ef] bg-white shadow-[0_20px_56px_rgba(47,25,61,0.08)]">
            {post.image && <img src={post.image} alt={post.title} className="max-h-[34rem] w-full object-cover" />}
            <div className="p-6 sm:p-10 md:p-14">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#702b70]">
                {post.category}{post.date ? ` · ${post.date}` : ""}
              </p>
              <h1 className="mt-4 font-jost text-3xl font-bold leading-tight tracking-tight text-[#24152d] sm:text-4xl md:text-5xl">{post.title}</h1>
              <p className="mt-7 whitespace-pre-wrap text-base leading-8 text-slate-600 sm:text-lg">{post.content}</p>
            </div>
          </article>
        ) : (
          <div className="rounded-2xl border border-[#ebe6ef] bg-white p-10 text-center text-slate-500">News story not found.</div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import BlogCard from "../ui/BlogCard"
import SectionHeader from "../ui/SectionHeader"

const API = import.meta.env.VITE_API_URL || "https://royalgemschoolsbackend.vercel.app"

const Blog = () => {
  const [posts, setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState("")

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError("")
        const res  = await fetch(`${API}/api/blog`)
        const data = await res.json()
        // show only the 3 most recent posts on the homepage
        const all  = Array.isArray(data) ? data : data.posts || []
        setPosts(all.slice(0, 3))
      } catch (err) {
        console.error(err)
        setError("Could not load posts.")
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <section className="bg-[#f8f6fa] px-5 py-16 sm:px-8 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Latest news and stories"
          description="Discover the latest insights, tips, and stories from our educational community, including teaching strategies, student success stories, and school events."
        />
      <div aria-live="polite" aria-busy={loading}>
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
            <svg className="w-6 h-6 animate-spin text-[#f056f0]" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <span className="font-dm-sans text-sm">Loading posts...</span>
          </div>
        ) : error ? (
          <p className="text-center text-red-500 font-dm-sans py-12">{error}</p>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-400 font-dm-sans py-12">No posts yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard
                key={post._id}
                image={post.image}
                date={post.date}
                category={post.category}
                categoryColor="text-[#702b70]"
                title={post.title}
                href={`/blog/${post.slug || post._id}`}
              />
            ))}
          </div>
        )}
      </div>
        <div className="mt-2 text-center">
          <Link to="/blog" className="inline-flex items-center justify-center rounded-full border border-[#702b70] px-5 py-3 text-sm font-bold text-[#702b70] transition hover:bg-[#702b70] hover:text-white">
            Explore all news
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Blog
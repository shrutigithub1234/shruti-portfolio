import Link from 'next/link'

const posts = [
  {
    slug: 'frontend-performance-checklist',
    title: 'Frontend Performance Checklist',
    excerpt: 'A practical checklist to improve your app’s perceived and real performance.'
  },
  {
    slug: 'microfrontends-when-to-use-them',
    title: 'Microfrontends — When to Use Them',
    excerpt: 'Guidance on when microfrontends make sense and common pitfalls.'
  }
]

export default function Blog() {
  return (
    <div>
      <h1 className="text-2xl font-bold pt-4">Case Studies & Blog</h1>
      <div className="mt-4 space-y-4">
        {posts.map(p => (
          <article key={p.slug} className="border rounded p-4 bg-white dark:bg-gray-900">
            <h2 className="font-semibold">{p.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{p.excerpt}</p>
            <Link href={`/blog/${p.slug}`} className="text-sm underline mt-2 inline-block">
              Read
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

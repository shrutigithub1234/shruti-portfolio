import { useRouter } from 'next/router'

export default function Post() {
  const { query } = useRouter()
  const slug = query.slug

  return (
    <div>
      <h1 className="text-2xl font-bold pt-4">{slug}</h1>
      <p className="mt-4 text-gray-600 dark:text-gray-300">
        This is a placeholder case study. Replace with your writeup explaining the problem, approach, and results.
      </p>
    </div>
  )
}

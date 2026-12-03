import Link from "next/link";
import { getBlogPost } from "@/content/blog";

/**
 * "Related guides" links from a tool page to blog posts on the same topic. The blog is English only, so pages
 * that also render in other languages show this for English only.
 */
export function RelatedGuides({
  slugs,
  className = "mt-12",
}: {
  slugs: readonly string[];
  className?: string;
}) {
  const posts = slugs.map((slug) => {
    const post = getBlogPost(slug);
    if (!post) throw new Error(`RelatedGuides: no blog post "${slug}"`);
    return post;
  });

  return (
    <section aria-labelledby="related-guides" className={`cv-auto ${className}`}>
      <h2 id="related-guides" className="mb-4 text-2xl font-bold tracking-tight">
        Related guides
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="block h-full rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
            >
              <span className="block font-semibold text-text">{post.title}</span>
              <span className="mt-1 block text-sm text-muted">{post.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

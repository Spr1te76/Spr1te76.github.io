import type { APIRoute } from 'astro';
import { formatDate, getSortedPosts } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();

  const payload = posts.map((post) => {
    const cleanBody = (post.body || '')
      .replace(/```[\s\S]*?```/g, (m) => m.replace(/```\w*\n?/g, ' '))
      .replace(/[#>*_`~\[\]()!-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      slug: post.id,
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      tags: post.data.tags,
      date: formatDate(post.data.pubDate),
      body: cleanBody,
    };
  });

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};

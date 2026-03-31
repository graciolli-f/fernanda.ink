import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('posts')).filter((post) => post.data.published);
  return rss({
    title: 'fernanda.ink',
    description: 'Thoughts on AI, verification, and software that works.',
    site: context.site,
    items: posts
      .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())
      .map((post) => ({
        title: post.data.title,
        pubDate: new Date(post.data.date + 'T00:00:00'),
        description: post.data.description,
        link: `/posts/${post.id}`,
      })),
  });
}

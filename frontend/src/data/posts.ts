import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './profile';

export type Post = CollectionEntry<'blog'>;
export function postURL(post: Post) {
  const [lang, slug] = post.id.split('/');
  return `/${lang}/blog/${slug}/`;
}

export async function publishedPosts(lang?: Lang) {
  const posts = await getCollection('blog', (post) =>
    !post.data.draft && (!lang || post.id.startsWith(lang + '/'))
  );
  return posts.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime()
    || a.data.translationKey.localeCompare(b.data.translationKey)
  );
}

import { getCollection, type CollectionEntry } from 'astro:content';
import { slugify } from './common-utils';

export function sortItemsByDateDesc(itemA: CollectionEntry<'blog' | 'projects' | 'ghost'>, itemB: CollectionEntry<'blog' | 'projects' | 'ghost'>) {
    const aOrder = (itemA.data as any).order;
    const bOrder = (itemB.data as any).order;
    if (typeof aOrder === 'number' && typeof bOrder === 'number') {
        return aOrder - bOrder;
    }
    if (typeof aOrder === 'number') return -1;
    if (typeof bOrder === 'number') return 1;
    return new Date(itemB.data.publishDate ?? 0).getTime() - new Date(itemA.data.publishDate ?? 0).getTime();
}

export function getAllTags(posts: CollectionEntry<'blog'>[]) {
    const tags: string[] = [...new Set(posts.flatMap((post) => post.data.tags || []).filter(Boolean))];
    return tags
        .map((tag) => {
            return {
                name: tag,
                id: slugify(tag)
            };
        })
        .filter((obj, pos, arr) => {
            return arr.map((mapObj) => mapObj.id).indexOf(obj.id) === pos;
        });
}

export function getPostsByTag(posts: CollectionEntry<'blog'>[], tagId: string) {
    const filteredPosts: CollectionEntry<'blog'>[] = posts.filter((post) => (post.data.tags || []).map((tag) => slugify(tag)).includes(tagId));
    return filteredPosts;
}

export function publishedPosts() {
    return getCollection('blog', ({data})=>!data.draft);
}

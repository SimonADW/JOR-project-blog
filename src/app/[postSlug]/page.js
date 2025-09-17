import React from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import BlogHero from '@/components/BlogHero';
import styles from './postSlug.module.css';
import { loadBlogPost } from '@/helpers/file-helpers';
import CodeSnippet from '@/components/CodeSnippet';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
const DivisionGroupsDemo = dynamic(() => import('@/components/DivisionGroupsDemo'));
const CircularColorsDemo = dynamic(()=> import('@/components/CircularColorsDemo'));

export const getPostInfo = React.cache(
  async (slug) => await loadBlogPost(slug)
)

// Export metadata
export const generateMetadata = async ({ params }) => {
  const currentPost = await getPostInfo(params.postSlug);
  if(!currentPost) notFound();
  const { frontmatter } = currentPost;

  return {
    title: frontmatter.title,
    description: frontmatter.abstract
  }
}

async function BlogPost({ params }) {
  // Get content from slug and destructure frontmatter
  const { postSlug } = params;
  const currentPost = await getPostInfo(postSlug);
  const { frontmatter } = currentPost;  

  return (
    <article className={styles.wrapper}>
      <BlogHero
        title={frontmatter.title}
        publishedOn={frontmatter.publishedOn}
      />
      <div className={styles.page}>
        <MDXRemote
          source={currentPost.content}
          components={{
            pre: CodeSnippet,
            DivisionGroupsDemo,
            CircularColorsDemo
          }} />
      </div>
    </article>
  );
}

export default BlogPost;

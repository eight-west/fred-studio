import { defineField, defineType } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Metadata' },
    { name: 'seo', title: 'SEO' }
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: rule => rule.required().max(120)
    }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      description: 'Appears as biofred.us/blog/<slug>. Changing it breaks existing links.',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: rule => rule.required()
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      description: 'One or two sentences. Shown on the index and used as the search description.',
      type: 'text',
      rows: 3,
      group: 'content',
      validation: rule => rule.required().max(300)
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      description:
        'Shown on the blog index card and at the top of the post. If left empty the card falls back to the first image in the body.',
      type: 'image',
      options: { hotspot: true },
      group: 'content',
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }]
    }),
    defineField({
      name: 'body',
      title: 'Body',
      description:
        'Markdown. Headings (##) become the table of contents. Blockquotes starting with [!NOTE], [!WARNING], [!TIP] or [!CAUTION] become callouts.',
      type: 'markdown',
      group: 'content',
      validation: rule => rule.required()
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      description:
        'Controls visibility — the post stays hidden until this time has passed. Also the fallback ordering for posts with no explicit order. Not shown to readers.',
      type: 'datetime',
      group: 'meta',
      validation: rule => rule.required()
    }),
    defineField({
      name: 'featured',
      title: 'Show on the landing page',
      description:
        'Puts this post in the Research section of the landing page. Up to four show there, in the same order as the index. With none ticked the section falls back to the first four posts.',
      type: 'boolean',
      initialValue: false,
      group: 'meta'
    }),
    defineField({
      name: 'position',
      title: 'Order in the list',
      description:
        'Where this post sits on the index. Lower numbers come first. Leave it empty and the post falls in behind the numbered ones, oldest first.',
      type: 'number',
      group: 'meta',
      validation: rule => rule.min(0).integer()
    }),
    defineField({
      name: 'displayDate',
      title: 'Display date',
      description:
        'The date reported to search engines as the publication date, and used for the sitemap. Not rendered on the site. Leave empty to use the published date.',
      type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
      group: 'meta'
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
      group: 'meta'
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'meta'
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'meta'
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      description: 'Overrides the post title in search results and link previews.',
      type: 'string',
      group: 'seo',
      validation: rule => rule.max(60)
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      description: 'Overrides the excerpt in search results and link previews.',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: rule => rule.max(160)
    }),
    defineField({
      name: 'ogImage',
      title: 'Social share image',
      description: '1200x630 works best. Falls back to the site image.',
      type: 'image',
      group: 'seo'
    })
  ],
  orderings: [
    {
      title: 'Site order',
      name: 'sitePosition',
      by: [
        { field: 'position', direction: 'asc' },
        { field: 'publishedAt', direction: 'asc' }
      ]
    },
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'heroImage',
      featured: 'featured'
    },
    prepare: ({ title, subtitle, media, featured }) => ({
      title: featured ? `★ ${title}` : title,
      subtitle,
      media
    })
  }
});

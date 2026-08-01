import { defineArrayMember, defineField, defineType } from 'sanity';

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
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
            { title: 'Minor heading', value: 'h4' },
            { title: 'Quote', value: 'blockquote' }
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' }
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Code', value: 'code' }
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  {
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (rule: any) =>
                      rule.uri({
                        scheme: ['http', 'https', 'mailto'],
                        allowRelative: true
                      })
                  }
                ]
              }
            ]
          }
        }),
        defineArrayMember({ type: 'callout' }),
        defineArrayMember({ type: 'code' }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Alt text', type: 'string' },
            { name: 'caption', title: 'Caption', type: 'string' }
          ]
        })
      ],
      validation: rule => rule.required()
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      description: 'The post stays hidden until this date has passed.',
      type: 'datetime',
      group: 'meta',
      initialValue: () => new Date().toISOString(),
      validation: rule => rule.required()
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
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }]
    }
  ],
  preview: {
    select: { title: 'title', subtitle: 'publishedAt', media: 'ogImage' }
  }
});

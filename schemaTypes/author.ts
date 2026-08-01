import { defineField, defineType } from 'sanity';

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: rule => rule.required()
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string'
    })
  ],
  preview: {
    select: { title: 'name', subtitle: 'role' }
  }
});

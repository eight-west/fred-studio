import { defineField, defineType } from 'sanity';

export const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({
      name: 'kind',
      title: 'Kind',
      type: 'string',
      initialValue: 'info',
      options: {
        list: [
          { title: 'Note', value: 'info' },
          { title: 'Warning', value: 'warn' },
          { title: 'Tip', value: 'tip' },
          { title: 'Caution', value: 'danger' }
        ],
        layout: 'radio'
      },
      validation: rule => rule.required()
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }] }],
      validation: rule => rule.required()
    })
  ],
  preview: {
    select: { kind: 'kind', body: 'body' },
    prepare({ kind, body }) {
      const first = body?.[0]?.children?.[0]?.text ?? '';
      return { title: `Callout — ${kind}`, subtitle: first };
    }
  }
});

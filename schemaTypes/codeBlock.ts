import { defineField, defineType } from 'sanity';

export const codeBlock = defineType({
  name: 'code',
  title: 'Code block',
  type: 'object',
  fields: [
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      initialValue: 'text',
      options: {
        list: [
          { title: 'Plain text', value: 'text' },
          { title: 'Bash', value: 'bash' },
          { title: 'JSON', value: 'json' },
          { title: 'Python', value: 'python' },
          { title: 'SQL', value: 'sql' },
          { title: 'YAML', value: 'yaml' },
          { title: 'JavaScript', value: 'javascript' },
          { title: 'TypeScript', value: 'typescript' }
        ]
      }
    }),
    defineField({
      name: 'filename',
      title: 'Filename',
      description: 'Optional. Shown in the bar above the code.',
      type: 'string'
    }),
    defineField({
      name: 'code',
      title: 'Code',
      type: 'text',
      rows: 12,
      validation: rule => rule.required()
    })
  ],
  preview: {
    select: { language: 'language', filename: 'filename', code: 'code' },
    prepare({ language, filename, code }) {
      return {
        title: filename || `${language} snippet`,
        subtitle: (code ?? '').split('\n')[0]
      };
    }
  }
});

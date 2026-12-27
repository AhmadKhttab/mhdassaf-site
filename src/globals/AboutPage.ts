import type { GlobalConfig } from 'payload'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'about',
      type: 'group',
      label: 'About us section',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text1', type: 'textarea', localized: true, label: 'Paragraph 1' },
        { name: 'text2', type: 'textarea', localized: true, label: 'Paragraph 2' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'vision',
      type: 'group',
      label: 'Vision section',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'mission',
      type: 'group',
      label: 'Mission section',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'offices',
      type: 'group',
      label: 'Offices section',
      fields: [
        { name: 'title', type: 'text', localized: true },
        {
          name: 'list',
          type: 'array',
          label: 'Offices',
          fields: [
            { name: 'city', type: 'text', required: true, localized: true },
            { name: 'country', type: 'text', required: true, localized: true },
          ],
        },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

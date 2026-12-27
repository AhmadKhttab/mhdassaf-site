import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'learnMore', type: 'text', localized: true, label: 'Button label (Learn more)' },
    {
      name: 'about',
      type: 'group',
      label: 'About section',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text1', type: 'textarea', localized: true, label: 'Paragraph 1' },
        { name: 'text2', type: 'textarea', localized: true, label: 'Paragraph 2' },
      ],
    },
    {
      name: 'services',
      type: 'group',
      label: 'Services section',
      fields: [
        { name: 'label', type: 'text', localized: true },
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'portfolio',
      type: 'group',
      label: 'Projects section',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'team',
      type: 'group',
      label: 'Team section',
      fields: [
        { name: 'label', type: 'text', localized: true },
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'counters',
      type: 'array',
      label: 'Counters',
      maxRows: 4,
      fields: [
        { name: 'value', type: 'number', required: true },
        { name: 'suffix', type: 'text', admin: { description: 'Example: +' } },
        { name: 'label', type: 'text', required: true, localized: true },
      ],
    },
    { name: 'clientsTitle', type: 'text', localized: true, label: 'Clients section title' },
    {
      name: 'certificatesTitle',
      type: 'text',
      localized: true,
      label: 'Certificates section title',
    },
  ],
}

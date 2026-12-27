import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'address', type: 'text', localized: true },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text' },
    { name: 'copyright', type: 'text', localized: true },
    {
      name: 'social',
      type: 'group',
      label: 'Social links',
      admin: { description: 'Full links (https://...). Leave empty to hide an icon.' },
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'twitter', type: 'text', label: 'X (Twitter)' },
        { name: 'facebook', type: 'text' },
        { name: 'youtube', type: 'text' },
      ],
    },
  ],
}

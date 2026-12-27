import type { CollectionConfig } from 'payload'

const youtubeRegex =
  /^(https?:\/\/)?(www\.|m\.)?(youtube\.com\/(watch\?v=|embed\/|shorts\/)|youtu\.be\/)[\w-]{11}/

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date', 'featured', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'يظهر في الرابط، بأحرف إنكليزية صغيرة وشرطات. مثال: marota-city' },
    },
    { name: 'date', type: 'date', admin: { description: 'تاريخ المشروع' } },
    { name: 'client', type: 'text', localized: true },
    { name: 'category', type: 'relationship', relationTo: 'categories' },
    {
      name: 'scope',
      type: 'text',
      localized: true,
      admin: { description: 'نطاق العمل، مثال: تصميم وتنفيذ' },
    },
    { name: 'description', type: 'richText', localized: true },
    { name: 'coverImage', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'gallery',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'videoUrl',
      type: 'text',
      admin: { description: 'رابط الفيديو من يوتيوب (اختياري)' },
      validate: (value: string | null | undefined) => {
        if (!value) return true
        return youtubeRegex.test(value) || 'أدخل رابط يوتيوب صحيحاً'
      },
    },
    {
      name: 'teamMembers',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true, localized: true }],
    },
    { name: 'featured', type: 'checkbox', defaultValue: false },
  ],
}

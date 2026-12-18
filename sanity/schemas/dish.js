// Sanity schema: one lunch dish on one weekday.
// The same dish served Mon-Fri exists as one document per weekday
// (e.g. dish-mon-1 ... dish-fri-1), matching the printed lunch menu
// where dishes 7-10 change by day. Edit price/name per day as needed.
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'dish',
  title: 'Lunch dish',
  type: 'document',
  fields: [
    defineField({name: 'nameEn', title: 'Name (English)', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'nameSv', title: 'Name (Swedish)', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'descriptionEn', title: 'Description (English)', type: 'text', rows: 2}),
    defineField({name: 'descriptionSv', title: 'Description (Swedish)', type: 'text', rows: 2}),
    defineField({
      name: 'price', title: 'Price (kr)', type: 'number',
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: 'image', title: 'Photo (upload in Studio)', type: 'image',
      options: {hotspot: true},
      description: 'If empty, the website uses the built-in photo from imagePath below.',
    }),
    defineField({
      name: 'imagePath', title: 'Built-in photo path (fallback)', type: 'string',
      description: 'e.g. img/dish-tandoori.jpg — only used when no photo is uploaded above.',
    }),
    defineField({name: 'imageAlt', title: 'Photo alt text', type: 'string'}),
    defineField({
      name: 'category', title: 'Category', type: 'string',
      options: {list: [{title: 'Lunch', value: 'lunch'}]},
      initialValue: 'lunch',
    }),
    defineField({
      name: 'weekday', title: 'Weekday', type: 'string',
      options: {
        list: [
          {title: 'Monday', value: 'mon'},
          {title: 'Tuesday', value: 'tue'},
          {title: 'Wednesday', value: 'wed'},
          {title: 'Thursday', value: 'thu'},
          {title: 'Friday', value: 'fri'},
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({name: 'number', title: 'Menu number (1-10)', type: 'number'}),
    defineField({name: 'tagEn', title: 'Tag (English, optional)', type: 'string'}),
    defineField({name: 'tagSv', title: 'Tag (Swedish, optional)', type: 'string'}),
    defineField({
      name: 'available', title: 'Available (show on website)', type: 'boolean',
      initialValue: true,
    }),
    defineField({name: 'sortOrder', title: 'Sort order', type: 'number', initialValue: 0}),
  ],
  orderings: [
    {
      title: 'Weekday, then menu number',
      name: 'weekdaySort',
      by: [{field: 'weekday', direction: 'asc'}, {field: 'sortOrder', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'nameEn', weekday: 'weekday', number: 'number', price: 'price', media: 'image'},
    prepare({title, weekday, number, price, media}) {
      return {
        title: `${number ? number + '. ' : ''}${title || 'Untitled dish'}`,
        subtitle: `${(weekday || '').toUpperCase()} · ${price ?? ''} kr`,
        media,
      }
    },
  },
})

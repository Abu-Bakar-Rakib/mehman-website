// Sanity schema: an "Extras" item (extra bread etc.)
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'extraItem',
  title: 'Extra item',
  type: 'document',
  fields: [
    defineField({name: 'nameEn', title: 'Name (English)', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'nameSv', title: 'Name (Swedish)', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'price', title: 'Price (kr)', type: 'number',
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: 'available', title: 'Available (show on website)', type: 'boolean',
      initialValue: true,
    }),
    defineField({name: 'sortOrder', title: 'Sort order', type: 'number', initialValue: 0}),
  ],
  preview: {
    select: {title: 'nameEn', price: 'price'},
    prepare({title, price}) {
      return {title, subtitle: `${price ?? ''} kr`}
    },
  },
})

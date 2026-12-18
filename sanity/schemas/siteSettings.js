// Sanity schema: site-wide settings (opening hours, phone, etc.)
// Keep ONE document of this type (the seed creates it as "siteSettings").
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site settings (opening hours & contact)',
  type: 'document',
  fields: [
    defineField({name: 'weekdayEn', title: 'Opening hours Mon-Fri (English)', type: 'string'}),
    defineField({name: 'weekdaySv', title: 'Opening hours Mon-Fri (Swedish)', type: 'string'}),
    defineField({name: 'weekendEn', title: 'Opening hours Sat-Sun (English)', type: 'string'}),
    defineField({name: 'weekendSv', title: 'Opening hours Sat-Sun (Swedish)', type: 'string'}),
    defineField({name: 'lunchEn', title: 'Lunch hours (English)', type: 'string'}),
    defineField({name: 'lunchSv', title: 'Lunch hours (Swedish)', type: 'string'}),
    defineField({name: 'lunchOfferFromPrice', title: 'Daily lunch from price (kr)', type: 'number'}),
    defineField({name: 'phone', title: 'Phone', type: 'string'}),
    defineField({name: 'mobile', title: 'Mobile', type: 'string'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'address', title: 'Address', type: 'string'}),
  ],
  preview: {
    prepare() {
      return {title: 'Site settings'}
    },
  },
})

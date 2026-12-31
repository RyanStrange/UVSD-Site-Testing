import {defineType, defineField, defineArrayMember} from 'sanity'

export const missionType = defineType({
  name: 'mission',
  title: 'Mission',
  type: 'document',

  fields: [
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'title',
      title: 'Mission Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'status',
      title: 'Mission Status',
      type: 'string',
      options: {
        list: [
          {title: 'Completed', value: 'Completed'},
          {title: 'In Orbit', value: 'In Orbit'},
          {title: 'In Development', value: 'In Development'},
          {title: 'In Testing', value: 'In Testing'},
          {title: 'In Planning', value: 'In Planning'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      description: 'Optional. Also used on the mission\'s card. Without one, the page header is plain navy.',
      type: 'image',
      options: {hotspot: true},
    }),

    defineField({
      name: 'overview',
      title: 'Mission Overview',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),

        defineField({
          name: 'description',
          title: 'Description',
          type: 'array',
          of: [defineArrayMember({type: 'text'})],
          validation: (Rule) => Rule.required(),
        }),

        defineField({
          name: 'image',
          title: 'Overview Image',
          description: 'Optional. Without one, the overview text takes the full width.',
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative Text',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),

        defineField({
          name: 'externalLink',
          title: 'External Link',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Link Text',
              type: 'string',
            }),
            defineField({
              name: 'url',
              title: 'URL',
              description: 'A page on this site, like /missions, or a full address starting with https://.',
              type: 'string',
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: 'specifications',
      title: 'Mission Specifications',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: 'gallery',
      title: 'Photo Gallery',
      description: 'Optional. Only uploaded photos are shown; with none, the gallery is hidden. Empty slots can be removed.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative Text',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: 'featuredOnHome',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
})

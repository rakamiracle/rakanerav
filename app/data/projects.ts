export type ProjectGroup = 'web' | 'study'

export interface GalleryProject {
  id: 'chatbot-hadist' | 'globerse'
  group: ProjectGroup
  title: string
  catalogueTitle: string
  detail: string
  overview: string
  url?: string
}

export const projects: GalleryProject[] = [
  {
    id: 'chatbot-hadist',
    group: 'web',
    title: 'Tanya Hadis',
    catalogueTitle: 'Tanya Hadis',
    detail: 'Chatbot untuk belajar hadis lewat pertanyaan seperti “Apa peran niat dalam beramal?”',
    overview: 'I built a chatbot for exploring hadith through questions like “How does intention shape our actions?”',
  },
  {
    id: 'globerse',
    group: 'web',
    title: 'globerse.org',
    catalogueTitle: 'Globerse',
    detail: 'Saya menangani seluruh pengembangan teknis situs Globerse, dari frontend hingga backend.',
    overview: 'I build the front end and back end of Globerse’s scholarship platform. I added support for Indonesian, English, Russian, Arabic, and Swahili.',
    url: 'https://globerse.org',
  },
]

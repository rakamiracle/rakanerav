export type ProjectGroup = 'web' | 'study'

export interface GalleryProject {
  id: 'portfolio' | 'kiosana' | 'education' | 'chatbot-hadist' | 'globerse'
  group: ProjectGroup
  title: string
  catalogueTitle: string
  detail: string
  overview: string
  url?: string
}

export const projects: GalleryProject[] = [
  {
    id: 'portfolio',
    group: 'web',
    title: 'Portofolio Raka',
    catalogueTitle: 'Raka’s portfolio',
    detail: 'Rumah untuk proyek dan catatan saya, dibuat dengan Nuxt dan Vue.',
    overview: 'I built this site with Nuxt and Vue to share my projects, experiments, and notes.',
    url: 'https://rakanerav.my.id',
  },
  {
    id: 'kiosana',
    group: 'web',
    title: 'Kiosana Web',
    catalogueTitle: 'Kiosana Web',
    detail: 'Desain UI dan kode frontend.',
    overview: 'I designed Kiosana’s web interface and wrote the front-end code.',
  },
  {
    id: 'education',
    group: 'web',
    title: 'Situs edukasi',
    catalogueTitle: 'Education website',
    detail: 'Laravel dan Tailwind CSS.',
    overview: 'I built the site in PHP with Laravel and styled its pages with Tailwind CSS.',
  },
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

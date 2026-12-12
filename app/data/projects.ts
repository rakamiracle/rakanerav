export type ProjectGroup = 'web' | 'study'

export interface GalleryProject {
  id: 'portfolio' | 'kiosana' | 'education' | 'chatbot-hadist' | 'globerse'
  group: ProjectGroup
  title: string
  detail: string
  url?: string
}

export const projects: GalleryProject[] = [
  { id: 'portfolio', group: 'web', title: 'Portofolio Raka', detail: 'Rumah untuk proyek dan catatan saya, dibuat dengan Nuxt dan Vue.', url: 'https://rakanerav.my.id' },
  { id: 'kiosana', group: 'web', title: 'Kiosana Web', detail: 'Desain UI dan kode frontend.' },
  { id: 'education', group: 'web', title: 'Situs edukasi', detail: 'Laravel dan Tailwind CSS.' },
  { id: 'chatbot-hadist', group: 'web', title: 'Tanya Hadis', detail: 'Chatbot untuk belajar hadis lewat pertanyaan seperti “Apa peran niat dalam beramal?”' },
  { id: 'globerse', group: 'web', title: 'globerse.org', detail: 'Saya menangani seluruh pengembangan teknis situs Globerse, dari frontend hingga backend.', url: 'https://globerse.org' },
]

import { blogPosts } from '../data/blog'
import { experience } from '../data/experience'
import { projects } from '../data/projects'

type SearchLink = { label: string; href: string }

export interface SearchAnswer {
  text: string
  links: SearchLink[]
  topic?: string
}

interface Entry extends SearchAnswer {
  topic: string
  keywords: string
  group?: string
  content?: string
}

const about = { label: 'Tentang Raka', href: '/tentang' }
const jobs = { label: 'Riwayat pengalaman', href: '/tentang#experience-title' }
const catalogue = { label: 'Lihat semua proyek', href: '/projects' }
const cv = { label: 'Buka CV (PDF)', href: '/cv-raka-sabri.pdf' }
const linkedin = { label: 'LinkedIn Raka', href: 'https://www.linkedin.com/in/rakasabri' }
const github = { label: 'GitHub Raka', href: 'https://github.com/rakamiracle' }
const blog = { label: 'Buka blog', href: '/blog' }

const sections: Entry[] = [
  {
    topic: 'profil', keywords: 'profil profile rakanerav biodata biografi about kenalan domisili lokasi tinggal jakarta',
    text: 'Raka Sabri adalah full stack engineer di Rekanesia dan memimpin tim teknis Globerse di Jakarta. Ia senang mengembangkan ide dari sketsa di Figma sampai menjadi aplikasi web.',
    links: [about],
  },
  {
    topic: 'proyek', keywords: 'proyek karya',
    text: `Ada ${projects.length} proyek di portofolio Raka. Proyeknya meliputi ${projects.map(p => p.title).join(', ')}. Kamu bisa menyebut salah satunya untuk melihat detailnya.`,
    links: [catalogue],
  },
  {
    topic: 'pengalaman', keywords: 'pengalaman karier karir pekerjaan',
    text: `Raka bekerja sebagai ${experience.filter(job => job.current).map(job => `${job.role} di ${job.company}`).join(' dan ')}. Riwayatnya juga mencakup ${experience.filter(job => !job.current).map(job => job.company).join(', ')}.`,
    links: [jobs],
  },
  {
    topic: 'keahlian', keywords: 'keahlian keterampilan teknologi tools framework kemampuan pemrograman kuasai dikuasai figma',
    text: 'Raka merancang antarmuka di Figma. Ia memakai Nuxt dan Vue untuk portofolio ini, serta Laravel dan Tailwind CSS untuk situs edukasi. Di Rekanesia, ia juga bekerja dengan TypeScript dan Go.',
    links: [catalogue, jobs],
  },
  {
    topic: 'kontak', keywords: 'kontak hubungi mengontak reach kolaborasi kerjasama sosmed sosial social email surel telepon whatsapp telegram instagram',
    text: 'Untuk menghubungi Raka, kamu bisa membuka profil LinkedIn yang ia cantumkan di portofolio.',
    links: [linkedin],
  },
  { topic: 'linkedin', keywords: 'linkedin', text: 'Ini profil LinkedIn Raka Sabri.', links: [linkedin] },
  { topic: 'github', keywords: 'github rakamiracle repo repositori repository kontribusi commit', text: 'Akun GitHub Raka adalah rakamiracle.', links: [github] },
  { topic: 'cv', keywords: 'cv resume curriculum vitae riwayat hidup', text: 'Kamu bisa membuka atau mengunduh CV Raka Sabri dalam format PDF.', links: [cv] },
  {
    topic: 'blog', keywords: 'blog artikel tulisan catatan',
    text: blogPosts.length ? 'Berikut tulisan yang sudah terbit di blog Raka.' : 'Belum ada tulisan yang diterbitkan di blog Raka.',
    links: [blog, ...blogPosts.slice(0, 3).map(post => ({ label: post.title, href: post.to }))],
  },
  {
    topic: 'foto', keywords: 'foto album potret galeri photo photos', content: 'tim Globerse Fore Coffee',
    text: 'Di album foto ada potret Raka, tim Product Innovation Technology Globerse, dan Raka di Fore Coffee.',
    links: [{ label: 'Lihat album foto', href: '/more/foto' }],
  },
  {
    topic: 'favorit', keywords: 'favorit favorite favourites kopi coffee fore hobi kesukaan suka',
    text: 'Raka suka Fore Coffee dan mengulik ide lewat kode.',
    links: [{ label: 'Lihat favorit Raka', href: '/more/favorit' }],
  },
]

const entries: Entry[] = [
  ...sections,
  ...projects.map(project => ({
    topic: 'project-' + project.id, group: 'proyek',
    keywords: [project.id, project.title, project.catalogueTitle].join(' '),
    content: [project.detail, project.overview].join(' '),
    text: `${project.title}. ${project.detail.replace(/\bsaya\b/gi, 'Raka')}`,
    links: [{ label: project.title, href: '/projects#project-' + project.id }],
  })),
  ...experience.map(job => ({
    topic: 'job-' + job.company, group: 'pengalaman', keywords: job.company,
    content: [job.role, job.skills, job.description, job.location].join(' '),
    text: `${job.role} di ${job.company}. ${job.description.replace(/\bSaya\b/g, 'Raka')}${job.skills ? ` Keahlian yang dicantumkan meliputi ${job.skills}.` : ''}`,
    links: [jobs],
  })),
  ...blogPosts.map(post => ({
    topic: post.to, group: 'blog', keywords: post.title, content: post.summary,
    text: post.summary, links: [{ label: post.title, href: post.to }],
  })),
]

// Canonical terms let a casual question use different wording from the source.
const aliases: Record<string, string> = {
  projects: 'proyek', project: 'proyek', projek: 'proyek', karya: 'proyek',
  pekerjaan: 'pengalaman', kerja: 'pengalaman', bekerja: 'pengalaman', experience: 'pengalaman', jabatan: 'pengalaman', peran: 'pengalaman',
  artikel: 'blog', tulisan: 'blog', catatan: 'blog',
  skills: 'keahlian', skill: 'keahlian', stack: 'teknologi', tech: 'teknologi',
  contact: 'kontak', menghubungi: 'hubungi', dihubungi: 'hubungi', hubungin: 'hubungi', mengontak: 'hubungi',
  hadist: 'hadis', hadith: 'hadis', portofolio: 'portfolio', website: 'web', situs: 'web',
  tautan: 'link', url: 'link', alamat: 'lokasi',
}
const filler = new Set(('ada adalah aja atau apa apakah aku anda bagaimanakah bagaimana bagi banget banyak berapa bikin bisa boleh buat cara cari carikan ' +
  'coba cerita ceritakan ceritain daftar dan dari dalam dengan di dia dikerjakan dibuat digunakan dimana dipakai dong gimana itu ini ingin juga kah kamu ke kerjakan ' +
  'kok lagi lebih lewat lihat mana mau memakai meminta mencari menggunakan minta nya oleh pada pakai pake pernah punya raka rakaaa sabri saat saja sama saya sekarang semua sedang si ' +
  'siapa soal sudah tampilkan tentang terkait the tolong tunjukkan untuk yang').split(' '))

function tokens(value: string) {
  const words = value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/\bkerja sama\b/g, 'kerjasama').replace(/\b(full|front|back)[- ](stack|end)\b/g, '$1$2')
    .replace(/([a-z]{3,})nya\b/g, '$1').match(/[a-z0-9]+/g) ?? []
  return [...new Set(words.filter(word => !filler.has(word)).map(word => aliases[word] ?? word))]
}

const index = entries.map(entry => ({
  entry,
  keywords: new Set(tokens(entry.keywords)),
  content: new Set(tokens(entry.content ?? '')),
}))

function reply(entry: Entry): SearchAnswer {
  return { text: entry.text, links: entry.links, topic: entry.topic }
}

export function searchPortfolio(question: string, previous?: SearchAnswer): SearchAnswer {
  const terms = tokens(question)
  const prior = previous?.topic && entries.find(entry => entry.topic === previous.topic)
  if (previous?.links.length && terms.length && terms.every(term => ['link', 'detail', 'lengkap', 'selengkap', 'lanjut'].includes(term))) {
    return { ...previous, text: 'Ini tautan untuk melihat detailnya.' }
  }
  if (!terms.length && /\b(raka+|sabri)\b/i.test(question)) return reply(sections[0]!)

  // A named section narrows a search. An elliptical follow-up like “yang pakai Laravel?”
  // can refine the last list without repeating the section name.
  const namedGroup = terms.find(term => ['proyek', 'pengalaman', 'blog'].includes(term))
  const scope = namedGroup || (prior && /\b(yang|kalau|kalo)\b/i.test(question) && (prior.group || prior.topic))
  const detailTerms = terms.filter(term => term !== namedGroup && term !== 'link')
  if (namedGroup && !detailTerms.length) return reply(sections.find(entry => entry.topic === namedGroup)!)
  if (namedGroup === 'blog' && !blogPosts.length) return reply(sections.find(entry => entry.topic === 'blog')!)

  const matches = index.map(({ entry, keywords, content }) => {
    const score = detailTerms.reduce((sum, term) => sum + (keywords.has(term) ? 3 : content.has(term) ? 2 : 0), 0)
    return { entry, score }
  }).filter(match => match.score > 0)
  const scoped = scope ? matches.filter(match => match.entry.group === scope) : []
  const candidates = (namedGroup || scoped.length ? scoped : matches).sort((a, b) => b.score - a.score)
  const best = candidates[0]
  if (best?.entry.group === 'proyek' || best?.entry.group === 'blog') {
    const related = candidates.filter(match => match.score === best.score && match.entry.group === best.entry.group)
    if (related.length > 1) {
      const links = related.slice(0, 4).map(match => match.entry.links[0]!)
      return { topic: best.entry.group, text: 'Ada beberapa hasil yang cocok. Pilih salah satu untuk melihat detailnya.', links }
    }
  }
  if (best) return reply(best.entry)

  if (/^(halo|hai|hi|hello|tes|permisi)[!.\s]*$/i.test(question.trim())) {
    return { text: 'Halo! Mau cari proyek, pengalaman kerja, atau kontak Raka?', links: [] }
  }
  return { text: 'Aku belum menemukan hasil yang cocok di portofolio. Coba nama proyek seperti Kiosana, keahlian seperti Laravel, atau kata “kontak”.', links: [] }
}

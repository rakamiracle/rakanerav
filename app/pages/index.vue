<script setup lang="ts">
import githubCalendar from '~/data/github-contributions.json'
import { projects } from '~/data/projects'

const tabs = ['README.md', 'Projects', 'CV', 'Experiments', 'Notes'] as const
type PortfolioTab = typeof tabs[number]
const activeTab = ref<PortfolioTab>('README.md')
const metalColor = ref('#aab3bf')
const nightScene = useState('hero-night-scene', () => false)
const projectCount = projects.filter(project => project.group === 'web').length
const studyCount = projects.filter(project => project.group === 'study').length
const tabList = useTemplateRef<HTMLDivElement>('tabList')
const tabCanScrollLeft = ref(false)
const tabCanScrollRight = ref(false)
const panels = useTemplateRef<HTMLDivElement>('panels')
const cvViewer = useTemplateRef<HTMLDialogElement>('cvViewer')
const cvTrigger = useTemplateRef<HTMLButtonElement>('cvTrigger')
const router = useRouter()
let scrollTimer: ReturnType<typeof setTimeout> | undefined

function updateTabEdges() {
  const list = tabList.value
  if (!list) return
  tabCanScrollLeft.value = list.scrollLeft > 1
  tabCanScrollRight.value = list.scrollLeft + list.clientWidth < list.scrollWidth - 1
}

function revealTab(index: number, focus = false) {
  const list = tabList.value
  const tab = list?.children[index] as HTMLButtonElement | undefined
  if (!list || !tab) return
  if (focus) tab.focus({ preventScroll: true })
  const bounds = tab.getBoundingClientRect()
  const strip = list.getBoundingClientRect()
  if (bounds.left < strip.left) list.scrollBy({ left: bounds.left - strip.left })
  else if (bounds.right > strip.right) list.scrollBy({ left: bounds.right - strip.right })
}

async function selectTab(tab: PortfolioTab, focus = false, behavior: ScrollBehavior = 'auto') {
  const index = tabs.indexOf(tab)
  clearTimeout(scrollTimer)
  activeTab.value = tab
  revealTab(index, focus)
  await nextTick()
  const track = panels.value
  if (track && activeTab.value === tab) track.scrollTo({ left: index * track.getBoundingClientRect().width, behavior })
}

function syncSwipedTab() {
  const track = panels.value
  if (!track?.clientWidth) return
  const index = Math.round(track.scrollLeft / track.clientWidth)
  const tab = tabs[index]
  if (tab && tab !== activeTab.value) {
    activeTab.value = tab
    revealTab(index)
  }
}

// A snap can be interrupted when the selected panel changes height.
function onPanelScroll() {
  clearTimeout(scrollTimer)
  scrollTimer = setTimeout(syncSwipedTab, 150)
}

onMounted(() => {
  updateTabEdges()
  document.fonts?.ready.then(updateTabEdges)
  window.addEventListener('resize', updateTabEdges)
  function openLinkedGallery() {
    const { path, hash } = router.currentRoute.value
    if (path === '/' && hash === '#proyek') selectTab('Projects', false, 'instant')
  }
  openLinkedGallery()
  const stop = router.afterEach(openLinkedGallery)
  onBeforeUnmount(stop)
})

onBeforeUnmount(() => {
  clearTimeout(scrollTimer)
  window.removeEventListener('resize', updateTabEdges)
})

function moveTab(event: KeyboardEvent, index: number) {
  const last = tabs.length - 1
  const destinations: Record<string, number> = {
    ArrowLeft: index === 0 ? last : index - 1,
    ArrowRight: index === last ? 0 : index + 1,
    Home: 0,
    End: last,
  }
  const next = destinations[event.key]
  if (next === undefined) return
  event.preventDefault()
  selectTab(tabs[next]!, true)
}
</script>

<template>
  <div>
      <section id="ilustrasi-sepeda" class="hero" :class="{ 'hero-night': nightScene }" aria-labelledby="intro">
        <button type="button" class="hero-scene" aria-label="Mode malam pada ilustrasi sepeda"
          :aria-pressed="nightScene" :title="nightScene ? 'Kembali ke suasana pagi' : 'Lihat suasana malam'"
          @click="nightScene = !nightScene">
          <span class="scene-control" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <template v-if="nightScene">
                <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
              </template>
              <path v-else d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>
            </svg>
          </span>
        </button>
        <div class="hero-meta">
          <HeroLabel :night="nightScene" />
          <NextPrayer class="hero-prayer" />
        </div>
        <div class="title-rail">
          <h1 id="intro" lang="en">Hi, I’m Raka<span class="cyan">.</span></h1>
        </div>
        <p class="intro-copy" lang="en">I like building things. I’m a fullstack engineer who enjoys exploring ideas through code. Here, I share my projects, experiments, and what I learn along the way.</p>
        <div class="hero-actions">
          <div class="hero-nav-links">
            <a class="hero-project-link" href="#proyek" @click="selectTab('Projects')">Lihat proyek</a>
            <NuxtLink class="hero-about-link" to="/tentang">Tentang saya</NuxtLink>
          </div>
          <a class="work-at" href="https://globerse.org" target="_blank" rel="noopener noreferrer" aria-label="Work at Globerse (buka di tab baru)">
            <span lang="en">Work at</span>
            <span class="company-logo"><img src="/images/Globerse-Vertical.png" alt=""></span>
            <span class="work-at-name">Globerse</span>
          </a>
        </div>
      </section>

      <section class="projects" id="proyek" aria-labelledby="projects-title">
        <div class="section-heading" lang="en">
          <h2 id="projects-title">Project directory</h2>
          <span class="project-count mono">{{ projectCount }} {{ projectCount === 1 ? 'project' : 'projects' }}<template v-if="studyCount"> · {{ studyCount }} {{ studyCount === 1 ? 'study' : 'studies' }}</template></span>
        </div>
        <div class="workbench">
          <div class="tabbar">
            <span class="window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
            <div ref="tabList" class="directory-tabs" :class="{ 'fade-left': tabCanScrollLeft, 'fade-right': tabCanScrollRight }"
              role="tablist" lang="en" aria-labelledby="projects-title" @scroll.passive="updateTabEdges">
              <button
                v-for="(tab, index) in tabs" :id="`directory-tab-${index}`" :key="tab"
                type="button" role="tab" class="mono"
                :aria-selected="activeTab === tab" :aria-controls="`directory-panel-${index}`"
                :tabindex="activeTab === tab ? 0 : -1"
                @click="selectTab(tab)" @keydown="moveTab($event, index)"
              >{{ tab }}</button>
            </div>
          </div>
          <div ref="panels" class="directory-pages" @scroll.passive="onPanelScroll" @scrollend="syncSwipedTab">
            <section id="directory-panel-0" role="tabpanel" aria-labelledby="directory-tab-0"
              tabindex="0" :inert="activeTab !== 'README.md'" class="directory-panel readme">
              <div class="profile-identity">
                <img class="avatar" src="/images/rakaaa.jpg" alt="" width="56" height="56">
                <div>
                  <h3 id="profile-name">Rakaaa</h3>
                  <p>Fullstack Engineer at <a href="https://globerse.org">Globerse</a></p>
                </div>
              </div>
              <ul class="profile-details" role="list">
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></svg>
                  Jakarta City
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1.5a3 3 0 0 1 0 6h-1.9M3 22h16M7 3v3m4-4v4m4-3v3"/></svg>
                  Fore Coffee
                </li>
              </ul>
              <div class="profile-scene">
                <CodingDesk />
                <GitHubCalendar class="profile-calendar" :calendar="githubCalendar" />
              </div>
            </section>
            <section id="directory-panel-1" role="tabpanel" aria-labelledby="directory-tab-1"
              tabindex="0" :inert="activeTab !== 'Projects'" class="directory-panel gallery-panel">
              <ProjectGallery />
            </section>
            <section id="directory-panel-2" role="tabpanel" aria-labelledby="directory-tab-2"
              tabindex="0" :inert="activeTab !== 'CV'" class="directory-panel cv-panel">
              <img class="cv-backdrop" src="/images/image_cv.jpg" width="1170" height="2018"
                alt="" loading="lazy" decoding="async">
              <div class="cv-summary">
                <h3>Raka Sabri</h3>
                <p>Fullstack Engineer di Globerse, Jakarta.</p>
              </div>
              <div class="cv-preview">
                <button ref="cvTrigger" class="cv-preview-open" type="button" aria-haspopup="dialog"
                  aria-controls="cv-viewer" aria-label="Buka pratinjau CV" @click="cvViewer?.showModal()">
                  <img src="/images/cv-raka-sabri-preview.webp" width="720" height="1019"
                    alt="" loading="lazy" decoding="async">
                  <span><span>Buka <span class="wide-only">pratinjau </span>CV</span></span>
                </button>
                <a class="cv-preview-external" href="/cv-raka-sabri.pdf" target="_blank" rel="noopener"
                  aria-label="Buka PDF CV Raka Sabri di tab baru" title="Buka PDF di tab baru"><ExternalArrow /></a>
                <svg class="cv-rim" aria-hidden="true" focusable="false">
                  <rect x="1" y="1" pathLength="100" stroke="#99a6b4" stroke-width="1.5" stroke-dasharray="9 91" />
                  <rect x="1" y="1" pathLength="100" stroke="#d9e4ee" stroke-width="2" stroke-dasharray="3 97" />
                  <rect class="cv-rim-tip" x="1" y="1" pathLength="100" stroke="#fff" stroke-width="3" stroke-dasharray=".15 99.85" />
                </svg>
              </div>
              <CvHighlights :active="activeTab === 'CV'" />
            </section>
            <section id="directory-panel-3" role="tabpanel" aria-labelledby="directory-tab-3"
              tabindex="0" :inert="activeTab !== 'Experiments'" class="directory-panel experiment">
              <div class="badge-sample" :style="{ '--sample-color': metalColor }">
                <span class="sample-mark"><span class="company-logo"><img src="/images/Globerse-Vertical.png" alt=""></span>Globerse</span>
              </div>
              <div>
                <h3>Badge metalik</h3>
                <p>Pilih warna dasar untuk melihat bagaimana gradasinya berubah.</p>
                <label class="color-control">
                  <input v-model="metalColor" type="color" aria-label="Warna dasar badge">
                  Warna dasar <span class="mono">{{ metalColor }}</span>
                </label>
              </div>
            </section>
            <section id="directory-panel-4" role="tabpanel" aria-labelledby="directory-tab-4"
              tabindex="0" :inert="activeTab !== 'Notes'" class="directory-panel design-note">
              <h3>Dari kartu profil ke jendela Mac</h3>
              <p>Di versi awal, bilah README yang tebal lebih menonjol daripada foto dan nama saya. Saya menipiskan bilah itu dan menyisakan tiga titik warna di sudut supaya jendelanya tetap terasa seperti di Mac.</p>
              <p>Setiap bagian punya tab sendiri. Di ponsel, deretan tab bisa digeser sambil isi halaman tetap di tempat.</p>
            </section>
          </div>
        </div>
      </section>
      <dialog ref="cvViewer" id="cv-viewer" class="cv-viewer" aria-labelledby="cv-viewer-title"
        @click.self="cvViewer?.close()" @close="cvTrigger?.focus({ preventScroll: true })">
        <div class="cv-viewer-bar">
          <h2 id="cv-viewer-title">Pratinjau CV Raka Sabri</h2>
          <button type="button" autofocus aria-label="Tutup pratinjau CV" @click="cvViewer?.close()">×</button>
        </div>
        <div class="cv-viewer-page" tabindex="0" role="region" aria-label="Halaman CV">
          <img src="/images/cv-raka-sabri-preview.webp" width="720" height="1019"
            alt="CV Raka Sabri, Fullstack Engineer. Pengalaman kerja, proyek pilihan, keahlian teknis, dan pendidikan."
            loading="lazy" decoding="async">
        </div>
      </dialog>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

const activeSection = ref<'beranda' | 'proyek'>('beranda')
const aboutOpen = ref(false)
const projects = useTemplateRef<HTMLElement>('projects')
const aboutLink = useTemplateRef<HTMLAnchorElement>('aboutLink')
const closeLink = useTemplateRef<HTMLAnchorElement>('closeLink')
let opener: HTMLElement | null = null

async function openAbout(event?: MouseEvent) {
  opener = event?.currentTarget instanceof HTMLElement ? event.currentTarget : aboutLink.value
  aboutOpen.value = true
  await nextTick()
  closeLink.value?.focus({ preventScroll: true })
}

async function closeAbout() {
  aboutOpen.value = false
  if (window.location.hash === '#tentang') {
    const { pathname, search } = window.location
    window.history.replaceState(window.history.state, '', pathname + search)
  }
  await nextTick()
  opener?.focus({ preventScroll: true })
}

function updateNavigation() {
  if (!projects.value) return
  const atBottom = window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  activeSection.value = projects.value.getBoundingClientRect().top <= 80 || atBottom
    ? 'proyek'
    : 'beranda'
}

function syncLocation() {
  const anchor = window.location.hash.slice(1)
  if (anchor === 'tentang') {
    openAbout()
  } else {
    if (aboutOpen.value) closeAbout()
    if (anchor) document.getElementById(anchor)?.scrollIntoView()
  }
  updateNavigation()
}

onMounted(() => {
  syncLocation()
  window.addEventListener('hashchange', syncLocation)
  window.addEventListener('scroll', updateNavigation, { passive: true })
  window.addEventListener('resize', updateNavigation)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncLocation)
  window.removeEventListener('scroll', updateNavigation)
  window.removeEventListener('resize', updateNavigation)
})
</script>

<template>
  <div id="beranda">
    <a class="skip" :inert="aboutOpen" href="#utama">Lewati navigasi</a>
    <header class="topbar" :inert="aboutOpen">
      <div class="header-inner">
        <a class="brand" href="#beranda" aria-label="rakanerav, beranda">
          <img src="/mark.svg" alt="" width="30" height="30">rakanerav
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#beranda" :aria-current="activeSection === 'beranda' ? 'location' : undefined">Beranda</a>
          <a href="#proyek" :aria-current="activeSection === 'proyek' ? 'location' : undefined">Proyek</a>
          <a ref="aboutLink" href="#tentang" data-about @click.prevent="openAbout">Tentang</a>
        </nav>
      </div>
    </header>
    <main id="utama" class="frame" :inert="aboutOpen">
      <section class="hero" aria-labelledby="intro">
        <div class="hero-path mono">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 18V6a1.5 1.5 0 0 1 1.5-1.5h5l2.5 3h7.5A1.5 1.5 0 0 1 21 9v1M3 18l2.5-7h16l-2.3 7a2 2 0 0 1-1.9 1.4H4.5A1.5 1.5 0 0 1 3 18Z"/></svg>
          <span>~<span class="slash">/</span>portofolio<span class="slash">/</span><span class="file-label">app.vue</span></span>
        </div>
        <div class="title-rail">
          <h1 id="intro">Halo, saya Raka.<br>Ini portofolio saya<span class="cyan">.</span></h1>
        </div>
        <p class="intro-copy">Di sini saya akan membagikan <span>proyek</span> dan <span>eksperimen</span><br class="wide-only"> yang sedang saya kerjakan.</p>
        <div class="hero-actions">
          <a class="button primary" href="#proyek">Lihat proyek</a>
          <a class="button secondary" href="#tentang" data-about @click.prevent="openAbout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 7 5 5-5 5m8 0h7"/></svg>
            Tentang saya
          </a>
        </div>
      </section>

      <section ref="projects" class="projects" id="proyek" aria-labelledby="projects-title">
        <div class="section-heading">
          <h2 id="projects-title">Direktori proyek</h2>
          <span class="project-count mono">0 proyek</span>
        </div>
        <div class="workbench">
          <div class="editor" aria-label="Profil dalam format JSON">
            <div class="tabbar">
              <span class="window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="tab mono"><span class="braces">{ }</span> portofolio.json</span>
            </div>
            <pre class="source"><code><span class="line">{</span>
<span class="line">  <span class="key">"nama"</span>: <span class="string">"Raka Sabri"</span>,</span>
<span class="line">  <span class="key">"domain"</span>: <span class="string">"rakanerav.eu.cc"</span>,</span>
<span class="line">  <span class="key">"proyek"</span>: []</span>
<span class="line">}</span></code></pre>
          </div>
          <div class="preview">
            <div class="empty">
              <span class="folder-art" aria-hidden="true"><i class="folder-art__back"></i><i class="folder-art__side"></i><i class="folder-art__front"></i></span>
              <p>Belum ada proyek</p>
              <span>Proyek pertama akan muncul di sini.</span>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <span>© 2026 Raka Sabri</span>
        <span class="mono">rakanerav.eu.cc</span>
      </footer>
    </main>

    <section
      id="tentang"
      class="about-panel"
      :class="{ open: aboutOpen }"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
      @click.self="closeAbout"
      @keydown.esc="closeAbout"
      @keydown.tab.prevent
    >
      <div class="about-box">
        <a ref="closeLink" class="close" href="#beranda" aria-label="Tutup tentang saya" data-close @click.prevent="closeAbout">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
        </a>
        <div class="about-path mono">~/tentang</div>
        <h2 id="about-title">Raka Sabri<span class="cyan">.</span></h2>
        <p>Saya Raka. Ini ruang pribadi saya untuk menyimpan proyek dan eksperimen yang saya kerjakan.</p>
        <span class="about-domain mono">rakanerav.eu.cc</span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

const activeSection = ref<'beranda' | 'proyek'>('beranda')
const aboutOpen = ref(false)
const header = useTemplateRef<HTMLElement>('header')
const projects = useTemplateRef<HTMLElement>('projects')
const aboutLink = useTemplateRef<HTMLAnchorElement>('aboutLink')
const closeLink = useTemplateRef<HTMLAnchorElement>('closeLink')
const chatPanel = useTemplateRef<HTMLElement>('chatPanel')
let opener: HTMLElement | null = null

async function openAbout(event?: MouseEvent) {
  chatPanel.value?.hidePopover?.()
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
  if (!projects.value || !header.value) return
  const atBottom = window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  activeSection.value = projects.value.getBoundingClientRect().top <= header.value.offsetHeight + 2 || atBottom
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
    <header ref="header" class="topbar" :inert="aboutOpen">
      <div class="header-inner">
        <div class="brand-group">
          <a class="brand" href="#beranda" aria-label="rakanerav, beranda">
            <img class="avatar" src="/images/rakaaa.jpg" alt="" width="32" height="32">rakanerav
          </a>
          <HeaderSocials />
        </div>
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
          <h1 id="intro">Halo, saya Rakaaa.<br>Ini portofolio saya<span class="cyan">.</span></h1>
        </div>
        <p class="intro-copy">Di sini saya akan membagikan <span>proyek</span> dan <span>eksperimen</span><br class="wide-only"> yang sedang saya kerjakan.</p>
        <div class="hero-actions">
          <a class="button primary" href="#proyek">soon</a>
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
          <article class="editor" aria-label="Profil singkat Rakaaa">
            <div class="tabbar">
              <span class="window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="tab mono">README.md</span>
            </div>
            <ul class="readme" role="list">
              <li class="profile-name">
                <img class="avatar" src="/images/rakaaa.jpg" alt="" width="36" height="36">
                Rakaaa
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="7" width="18" height="14" rx="2"/>
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a24 24 0 0 0 18 0M12 12v3"/>
                </svg>
                Fullstack Engineer at globerse Jakarta City
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1.5a3 3 0 0 1 0 6h-1.9M3 22h16M7 3v3m4-4v4m4-3v3"/>
                </svg>
                Fore Coffee
              </li>
            </ul>
          </article>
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
        <span>© 2026 Rakaaa</span>
        <span class="mono">rakanerav.eu.cc</span>
      </footer>
    </main>
    <button type="button" class="moon-bubble" popovertarget="portfolio-chat" aria-haspopup="dialog"
      aria-controls="portfolio-chat" aria-label="Chat dengan asisten Rakaaa" :inert="aboutOpen">
      <img class="avatar" src="/images/bubble-avatar.webp?v=2" alt="" width="76" height="76">
    </button>
    <section id="portfolio-chat" ref="chatPanel" class="chat-popup" popover="auto" role="dialog" aria-labelledby="chat-title">
      <div class="chat-heading">
        <img class="avatar" src="/images/bubble-avatar.webp?v=2" alt="" width="36" height="36">
        <h2 id="chat-title">Asisten Rakaaa</h2>
        <button class="chat-close" type="button" popovertarget="portfolio-chat" popovertargetaction="hide"
          aria-label="Tutup chat" autofocus>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
        </button>
      </div>
      <div class="chat-body">
        <p id="chat-status">Layanan AI belum terhubung. Kamu bisa menulis draf di sini.</p>
      </div>
      <div class="chat-composer">
        <textarea aria-label="Draf pesan" aria-describedby="chat-status" placeholder="Tulis pesan…" rows="2"></textarea>
        <button type="button" aria-label="Kirim pesan" disabled>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>
        </button>
      </div>
    </section>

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
        <h2 id="about-title">Rakaaa<span class="cyan">.</span></h2>
        <p>Saya Rakaaa. Ini ruang pribadi saya untuk menyimpan proyek dan eksperimen yang saya kerjakan.</p>
        <span class="about-domain mono">rakanerav.eu.cc</span>
      </div>
    </section>
  </div>
</template>

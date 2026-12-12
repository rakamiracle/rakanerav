<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const route = useRoute()
const activeSection = ref<'beranda' | 'proyek'>('beranda')
const menuOpen = ref(false)
const moreOpen = ref(false)
const header = useTemplateRef<HTMLElement>('header')
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const moreNavigation = useTemplateRef<HTMLElement>('moreNavigation')
const moreButton = useTemplateRef<HTMLButtonElement>('moreButton')
let mobileLayout: MediaQueryList
const draft = ref('')
const draftField = useTemplateRef<HTMLTextAreaElement>('draftField')
const copyNotice = ref('')
const launcherAvatar = useTemplateRef<HTMLImageElement>('launcherAvatar')

function closeMenu() {
  menuOpen.value = false
  moreOpen.value = false
}

function dismissMenuWithKeyboard(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (moreOpen.value) {
    moreOpen.value = false
    moreButton.value?.focus()
  } else if (menuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

function dismissMenuOutside(event: Event) {
  if (!(event.target instanceof Node)) return
  if (moreOpen.value && !moreNavigation.value?.contains(event.target)) moreOpen.value = false
  if (menuOpen.value && !header.value?.contains(event.target)) closeMenu()
}

function followHeaderLink(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a') : null
  if (!link) return
  // Let the route watcher close the menu after its outgoing icons are captured.
  if (menuOpen.value && link.pathname === '/blog' && route.name !== 'blog') return
  closeMenu()
}

watch(() => route.fullPath, closeMenu)

function alignChatOrigin(event: ToggleEvent) {
  const panel = event.currentTarget as HTMLElement
  // Pick up the avatar at its current point in the idle animation.
  const pose = event.newState === 'open' && launcherAvatar.value
    ? getComputedStyle(launcherAvatar.value).transform
    : 'none'
  panel.style.setProperty('--launcher-pose', pose)
}

async function copyDraft() {
  const text = draft.value
  if (!text.trim()) return
  try {
    await navigator.clipboard.writeText(text)
    if (draft.value === text) copyNotice.value = 'Draf disalin.'
  } catch {
    if (draft.value !== text) return
    draftField.value?.select()
    copyNotice.value = 'Pilih Salin di menu teks.'
  }
}

function updateNavigation() {
  const projects = document.getElementById('proyek')
  if (!projects || !header.value) return
  const atBottom = window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  activeSection.value = projects.getBoundingClientRect().top <= header.value.offsetHeight + 2 || atBottom
    ? 'proyek' : 'beranda'
}

onMounted(() => {
  mobileLayout = window.matchMedia('(max-width: 52rem)')
  mobileLayout.addEventListener('change', closeMenu)
  document.addEventListener('pointerdown', dismissMenuOutside)
  document.addEventListener('focusin', dismissMenuOutside)
  document.addEventListener('keydown', dismissMenuWithKeyboard)
  updateNavigation()
  window.addEventListener('scroll', updateNavigation, { passive: true })
  window.addEventListener('resize', updateNavigation)
})

onBeforeUnmount(() => {
  mobileLayout?.removeEventListener('change', closeMenu)
  document.removeEventListener('pointerdown', dismissMenuOutside)
  document.removeEventListener('focusin', dismissMenuOutside)
  document.removeEventListener('keydown', dismissMenuWithKeyboard)
  window.removeEventListener('scroll', updateNavigation)
  window.removeEventListener('resize', updateNavigation)
})
</script>

<template>
  <div id="beranda" :class="{ 'blog-fade': route.meta.blogFade }">
    <a class="skip" href="#utama">Lewati navigasi</a>
    <header ref="header" class="topbar" @click="followHeaderLink">
      <div class="header-inner">
        <NuxtLink class="brand" to="/" aria-label="rakanerav, beranda">
          <img class="avatar" src="/images/rakaaa.jpg" alt="" width="32" height="32">rakanerav
        </NuxtLink>
        <button ref="menuButton" type="button" class="menu-toggle" aria-controls="header-navigation"
          :aria-expanded="menuOpen" @click="menuOpen = !menuOpen; moreOpen = false">
          {{ menuOpen ? 'Tutup' : 'Menu' }}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
            <path :d="menuOpen ? 'm6 6 12 12M6 18 18 6' : 'M3 8h18M3 16h18'"/>
          </svg>
        </button>
        <div id="header-navigation" class="header-navigation" :class="{ 'is-open': menuOpen }">
          <nav aria-label="Navigasi utama">
            <NuxtLink to="/blog">Blog</NuxtLink>
            <NuxtLink to="/#beranda" :aria-current="route.path === '/' && activeSection === 'beranda' ? 'location' : undefined">Beranda</NuxtLink>
            <NuxtLink to="/#proyek" :aria-current="route.path === '/' && activeSection === 'proyek' ? 'location' : undefined">Proyek</NuxtLink>
            <NuxtLink to="/tentang" :aria-current="route.path === '/tentang' ? 'page' : undefined">Tentang</NuxtLink>
            <div ref="moreNavigation" class="more-navigation">
              <button ref="moreButton" type="button" class="more-toggle" lang="en"
                :class="{ 'is-current': route.path === '/more' || route.path.startsWith('/more/') }"
                aria-controls="more-links" :aria-expanded="moreOpen" @click="moreOpen = !moreOpen">
                More
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <div v-show="moreOpen" id="more-links" class="more-links">
                <NuxtLink to="/more/foto">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="more-icon-silver" x1="0" y1="0" x2=".72" y2="1">
                        <stop stop-color="#f1f5f9"/>
                        <stop offset=".55" stop-color="#c6d0dc"/>
                        <stop offset="1" stop-color="#8798ac"/>
                      </linearGradient>
                    </defs>
                    <rect x="2.6" y="3.4" width="15.5" height="15.5" rx="2.5" transform="rotate(-9 10.4 11.2)" fill="#748395"/>
                    <rect x="5.4" y="5.4" width="16" height="16" rx="2.4" fill="url(#more-icon-silver)" stroke="#25303b"/>
                    <path d="M8 8h10.8v5.5l-2.9-2.9a.8.8 0 0 0-1.2 0l-3.4 4-1.2-1.2a.8.8 0 0 0-1.1 0l-1 1Z" fill="#394856"/>
                    <circle cx="10.8" cy="10.7" r="1.15" fill="#e5edf3"/>
                  </svg>
                  Foto
                </NuxtLink>
                <NuxtLink to="/more/favorit">
                  <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="url(#more-icon-silver)" d="M11.1 3.3a1 1 0 0 1 1.8 0l2.4 5.1 5.6.8a1 1 0 0 1 .6 1.7l-4.1 4 .9 5.6a1 1 0 0 1-1.4 1l-4.9-2.7-4.9 2.7a1 1 0 0 1-1.4-1l.9-5.6-4.1-4a1 1 0 0 1 .6-1.7l5.6-.8Z"/>
                  </svg>
                  Favorit
                </NuxtLink>
              </div>
            </div>
          </nav>
          <HeaderSocials v-if="route.name !== 'blog'" />
        </div>
      </div>
    </header>
    <main id="utama" class="frame">
      <NuxtPage />
      <footer v-if="route.name !== 'blog'">
        <span>© 2026 Rakaaa</span>
        <span class="mono">rakanerav.my.id</span>
      </footer>
    </main>
    <button type="button" class="moon-bubble" popovertarget="portfolio-chat" aria-haspopup="dialog"
      aria-controls="portfolio-chat" aria-label="Chat dengan asisten Rakaaa">
      <img ref="launcherAvatar" class="avatar" src="/images/bubble-avatar.webp?v=2" alt="" width="88" height="88">
    </button>
    <section id="portfolio-chat" class="chat-popup" popover="auto" role="dialog" aria-labelledby="chat-title" aria-describedby="chat-status"
      @beforetoggle="alignChatOrigin">
      <div class="chat-heading">
        <img class="avatar" src="/images/bubble-avatar.webp?v=2" alt="" width="40" height="40">
        <div>
          <h2 id="chat-title">Asisten Rakaaa</h2>
          <p id="chat-status">AI sedang offline</p>
        </div>
        <button class="chat-close" type="button" popovertarget="portfolio-chat" popovertargetaction="hide"
          aria-label="Tutup chat" autofocus>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
        </button>
      </div>
      <div class="chat-composer">
        <label for="portfolio-draft">Draf pesan</label>
        <textarea id="portfolio-draft" ref="draftField" v-model="draft" placeholder="Tulis pertanyaanmu…" rows="2" @input="copyNotice = ''"></textarea>
        <div class="draft-actions">
          <span role="status">{{ copyNotice || 'Draf hanya di tab ini.' }}</span>
          <button type="button" :disabled="!draft.trim()" @click="copyDraft">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>
            </svg>
            Salin draf
          </button>
        </div>
      </div>
    </section>

  </div>
</template>

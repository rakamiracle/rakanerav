<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { searchPortfolio, type SearchAnswer } from '~/utils/portfolioSearch'

const route = useRoute()
const menuOpen = ref(false)
const moreOpen = ref(false)
const header = useTemplateRef<HTMLElement>('header')
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const moreNavigation = useTemplateRef<HTMLElement>('moreNavigation')
const moreButton = useTemplateRef<HTMLButtonElement>('moreButton')
let mobileLayout: MediaQueryList
const question = ref('')
const turns = ref<{ question: string; answer: SearchAnswer }[]>([])
const suggestions = [
  'Apa saja proyek Raka?',
  'Raka kerja di mana?',
  'Bagaimana cara menghubungi Raka?',
]
const chatPanel = useTemplateRef<HTMLElement>('chatPanel')
const chatLog = useTemplateRef<HTMLElement>('chatLog')
const questionField = useTemplateRef<HTMLTextAreaElement>('questionField')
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
  const avatar = launcherAvatar.value
  if (!avatar) return
  // Hold the floating portrait at the same pose until the panel returns to it.
  panel.setAttribute('data-holds-avatar', '')
  const style = getComputedStyle(avatar)
  panel.style.setProperty('--launcher-pose', style.transform)
  panel.style.setProperty('--portrait-scale', String(parseFloat(style.width) / 40))
}

async function ask(input: string) {
  const text = input.trim()
  if (!text) return
  const answer = searchPortfolio(text, turns.value.at(-1)?.answer)
  turns.value.push({ question: text, answer })
  question.value = ''
  await nextTick()
  const log = chatLog.value
  const reply = log?.lastElementChild?.querySelector<HTMLElement>('.chat-answer')
  if (log && reply) log.scrollTop = reply.offsetTop
  questionField.value?.focus({ preventScroll: true })
}

function submitOnEnter(event: KeyboardEvent) {
  if (event.shiftKey || event.isComposing || event.keyCode === 229) return
  event.preventDefault()
  if (!event.repeat) ask(question.value)
}

async function onChatToggle(event: ToggleEvent) {
  const panel = event.currentTarget as HTMLElement
  if (event.newState === 'open') {
    if (window.matchMedia('(pointer: fine)').matches) questionField.value?.focus({ preventScroll: true })
    return
  }
  // A second toggle can reverse or cancel the return trip.
  await Promise.allSettled(panel.getAnimations().map(animation => animation.finished))
  if (getComputedStyle(panel).display === 'none') {
    panel.removeAttribute('data-holds-avatar')
  }
}

function opensNewTab(href: string) {
  return !href.startsWith('/') || href.endsWith('.pdf')
}

function followChatResult(event: MouseEvent, href: string) {
  if (opensNewTab(href) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  chatPanel.value?.hidePopover()
}

onMounted(() => {
  mobileLayout = window.matchMedia('(max-width: 52rem)')
  mobileLayout.addEventListener('change', closeMenu)
  document.addEventListener('pointerdown', dismissMenuOutside)
  document.addEventListener('focusin', dismissMenuOutside)
  document.addEventListener('keydown', dismissMenuWithKeyboard)
})

onBeforeUnmount(() => {
  mobileLayout?.removeEventListener('change', closeMenu)
  document.removeEventListener('pointerdown', dismissMenuOutside)
  document.removeEventListener('focusin', dismissMenuOutside)
  document.removeEventListener('keydown', dismissMenuWithKeyboard)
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
            <NuxtLink to="/#beranda" :aria-current="route.path === '/' ? 'page' : undefined">Beranda</NuxtLink>
            <NuxtLink to="/projects">Proyek</NuxtLink>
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
          <HeaderSocials :class="{ 'blog-sidebar-brands': route.name === 'blog' }" />
        </div>
      </div>
    </header>
    <main id="utama" class="frame">
      <NuxtPage />
      <footer v-if="route.name !== 'blog'">
        <HeaderSocials class="mobile-footer-socials" />
        <span>© 2026 Rakaaa</span>
        <span class="mono">rakanerav.my.id</span>
      </footer>
    </main>
    <button type="button" class="moon-bubble" popovertarget="portfolio-chat" aria-haspopup="dialog"
      aria-controls="portfolio-chat" aria-label="Chat dengan asisten Rakaaa">
      <img ref="launcherAvatar" class="avatar" src="/images/bubble-avatar.webp?v=2" alt="" width="88" height="88">
    </button>
    <section id="portfolio-chat" ref="chatPanel" class="chat-popup" popover="auto" role="dialog" aria-labelledby="chat-title" aria-describedby="chat-status"
      @beforetoggle="alignChatOrigin" @toggle="onChatToggle">
      <div class="chat-heading">
        <span class="chat-avatar-track" aria-hidden="true">
          <img class="avatar" src="/images/bubble-avatar.webp?v=2" alt="" width="40" height="40">
        </span>
        <div>
          <h2 id="chat-title">Asisten Rakaaa</h2>
          <p id="chat-status">Portofolio Raka Sabri</p>
        </div>
        <button class="chat-close" type="button" popovertarget="portfolio-chat" popovertargetaction="hide"
          aria-label="Tutup chat" autofocus>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg>
        </button>
      </div>
      <div ref="chatLog" class="chat-log" role="log" aria-label="Percakapan dengan Asisten Rakaaa" tabindex="0">
        <div class="chat-answer chat-welcome">
          <p><span class="chat-speaker">Asisten Rakaaa: </span>Halo! Ada yang ingin kamu tahu tentang Raka?</p>
        </div>
        <div v-if="!turns.length" class="chat-suggestions" role="group" aria-label="Contoh pertanyaan">
          <button v-for="prompt in suggestions" :key="prompt" type="button" @click="ask(prompt)">{{ prompt }}</button>
        </div>
        <div v-for="(turn, index) in turns" :key="index" class="chat-turn">
          <p class="chat-question"><span class="chat-speaker">Kamu: </span>{{ turn.question }}</p>
          <div class="chat-answer">
            <p><span class="chat-speaker">Asisten Rakaaa: </span>{{ turn.answer.text }}</p>
            <ul v-if="turn.answer.links.length" class="chat-results">
              <li v-for="link in turn.answer.links" :key="link.href">
                <NuxtLink :to="link.href" :external="opensNewTab(link.href)" :target="opensNewTab(link.href) ? '_blank' : undefined"
                  @click="followChatResult($event, link.href)">
                  {{ link.label }} <ExternalArrow v-if="opensNewTab(link.href)" /><span v-else aria-hidden="true">→</span>
                  <span v-if="opensNewTab(link.href)" class="chat-speaker"> (buka di tab baru)</span>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <form class="chat-composer" @submit.prevent="ask(question)">
        <div class="chat-input">
          <textarea id="portfolio-question" ref="questionField" v-model="question" rows="1"
            aria-label="Pesan untuk Asisten Rakaaa" placeholder="Tulis pesan…"
            enterkeyhint="send" @keydown.enter="submitOnEnter"></textarea>
          <button class="chat-send" type="submit" aria-label="Kirim pesan" title="Kirim pesan" :disabled="!question.trim()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 19V5m-6 6 6-6 6 6"/>
            </svg>
          </button>
        </div>
      </form>
    </section>

  </div>
</template>

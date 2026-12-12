<script setup lang="ts">
import { blogPosts } from '~/data/blog'

useSeoMeta({ title: 'Blog Raka — rakanerav' })

const query = ref('')
const searchField = useTemplateRef<HTMLInputElement>('searchField')
const term = computed(() => query.value.trim().toLocaleLowerCase('id'))
const results = computed(() => blogPosts.filter(post =>
  `${post.title} ${post.summary}`.toLocaleLowerCase('id').includes(term.value),
))

function clearSearch() {
  query.value = ''
  searchField.value?.focus()
}

function focusSearch(event: KeyboardEvent) {
  if (!event.shiftKey || event.key.toLowerCase() !== 's' || event.ctrlKey || event.altKey || event.metaKey ||
    event.defaultPrevented || event.isComposing) return
  const target = event.target
  if (target instanceof HTMLElement && (target.isContentEditable ||
    target.closest('input, textarea, select, dialog, [role="dialog"], [role="textbox"]'))) return
  event.preventDefault()
  searchField.value?.focus()
}

onMounted(() => window.addEventListener('keydown', focusSearch))
onBeforeUnmount(() => window.removeEventListener('keydown', focusSearch))
</script>

<template>
  <article class="blog-page" aria-labelledby="blog-title">
    <header class="blog-header">
      <BackHomeLink />
      <div class="blog-intro">
        <div class="blog-heading">
          <svg class="book-mark" aria-hidden="true" width="24" height="27" viewBox="0 0 30 34" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 7a3.5 3.5 0 0 1 3.5-3.5H24v22H9.5A3.5 3.5 0 0 0 6 29V7Z" fill="currentColor" fill-opacity=".07" stroke-width="1.6"/>
            <path d="M24 25.5v5H9.5A3.5 3.5 0 0 1 6 27.8M10.5 4v21" stroke-width="1.35"/>
            <path d="M14 10h6m-6 4h4" stroke-width="1.5"/>
          </svg>
          <h1 id="blog-title">Blog</h1>
        </div>
        <blockquote lang="en">The ulama said, “Knowledge is like prey, and writing is the rope that binds it.”</blockquote>
        <form class="blog-search" role="search" aria-label="Pencarian blog" @submit.prevent="searchField?.blur()">
          <label class="search-field">
            <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.3 4.3"/>
            </svg>
            <input ref="searchField" v-model="query" type="search" placeholder="Cari tulisan…" aria-label="Cari tulisan"
              aria-controls="blog-results" aria-keyshortcuts="Shift+S" @keydown.esc.prevent="clearSearch">
            <kbd v-if="!query" class="search-shortcut" aria-hidden="true">⇧ S</kbd>
          </label>
          <button v-if="query" type="button" class="clear-search" aria-label="Hapus pencarian" @click="clearSearch">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="9" fill="currentColor" opacity=".13"/>
              <path d="m7 7 6 6m0-6-6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
            </svg>
          </button>
        </form>
      </div>
    </header>
    <div id="blog-results" class="blog-results">
      <p v-if="!results.length" role="status">{{ term ? 'Tidak ada tulisan yang cocok dengan pencarianmu.' : 'Belum ada tulisan yang diterbitkan.' }}</p>
      <ul v-else>
        <li v-for="post in results" :key="post.to"><NuxtLink :to="post.to">{{ post.title }}</NuxtLink><p>{{ post.summary }}</p></li>
      </ul>
    </div>
    <footer class="blog-footer">
      <div class="blog-author">
        <NuxtLink class="author-name" to="/tentang" aria-label="Tentang Raka Sabri">Raka Sabri</NuxtLink>
        <NuxtLink class="author-site" to="/">rakanerav.my.id</NuxtLink>
      </div>
      <HeaderSocials class="blog-socials" />
      <small>© 2026</small>
    </footer>
  </article>
</template>

<style scoped>
.blog-page {
  --blog-inset: clamp(1.15rem, 4.5vw, 5rem);
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - var(--header-height) - 1px);
}
.blog-header {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(.35rem, 1vw, .65rem) var(--blog-inset) clamp(1.35rem, 2.6vw, 2rem);
  border-bottom: 1px solid var(--line);
  background: radial-gradient(ellipse at 40% 0%, #203436 0%, #111e24 38%, transparent 75%), #0a1017;
}
/* Fine page edges echo the dark ruled frame around the portfolio. */
.blog-header::before, .blog-header::after {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
  width: 68%;
  height: 145%;
  border: 1px solid #94babd24;
  border-radius: 48%;
  background: repeating-radial-gradient(ellipse at center, transparent 0 8px, #afcecd14 8.5px 9px, transparent 9.5px 16px);
  mask-image: linear-gradient(110deg, #000 5%, transparent 80%);
}
.blog-header::before { left: -41%; bottom: -86%; transform: rotate(-25deg); }
.blog-header::after { right: -37%; top: -65%; transform: rotate(148deg); opacity: .7; }
.blog-intro { display: grid; justify-items: center; max-width: 28rem; margin: .4rem auto 0; text-align: center; }
.blog-heading { display: flex; align-items: center; gap: .4rem; }
.book-mark { color: #94b6ac; }
.blog-intro h1 {
  margin: 0; padding: 0; color: #a8d9c9;
  font-size: clamp(2rem, 3.25vw, 2.5rem); font-weight: 610; line-height: 1.1; letter-spacing: -.055em;
}
.blog-intro blockquote {
  max-width: 46ch; margin: .625rem 0 0; color: #b7c3c6; font-size: clamp(.875rem, 1.2vw, .9375rem);
  line-height: 1.5; text-wrap: balance;
}
.blog-search {
  display: flex;
  align-items: center;
  width: min(100%, 24rem);
  margin-top: 1rem;
  border: 1px solid #a4c8bf40;
  border-radius: 999px;
  background: linear-gradient(160deg, #203031, #141f24 52%, #131c22);
  box-shadow: inset 0 1px 0 #e2fff608, 0 2px 5px #02090d26;
}
.blog-search:focus-within { border-color: #87ac9f; outline: 1px solid #87ac9f; }
.search-field {
  display: flex; align-items: center; gap: .65rem; flex: 1; min-width: 0;
  padding-inline: 1rem .75rem; cursor: text;
}
.search-icon { flex: none; color: #97b8af; }
.blog-search input {
  flex: 1; min-width: 0; min-height: 44px; padding: 0; border: 0; outline: none;
  background: transparent; color: var(--text); caret-color: #b6dece; font: inherit; font-size: 1rem;
}
.blog-search input::placeholder { color: #aabbb9; opacity: 1; }
.blog-search input::-webkit-search-cancel-button { -webkit-appearance: none; }
.clear-search {
  display: grid; place-items: center; flex: none; width: 44px; height: 44px;
  padding: 0; border: 0; border-radius: 50%; color: #adc1bc; background: transparent; cursor: pointer;
}
.clear-search:focus-visible { outline: 2px solid #a8d9c9; outline-offset: -4px; }
.search-shortcut { display: none; }
@media (min-width: 40rem) and (pointer: fine) {
  .search-shortcut {
    display: block; padding: .15rem .5rem; border-radius: .45rem;
    background: #b9d5cd10; color: #adbfbb; font: .72rem/1.35 var(--mono); white-space: nowrap;
  }
}
@media (hover: hover) {
  .blog-search:hover:not(:focus-within) { border-color: #a4c8bf73; }
  .clear-search:hover { color: #e1f3ed; }
}
@media (prefers-reduced-motion: no-preference) {
  .blog-search { transition: border-color .16s ease; }
}
.blog-results, .blog-footer { width: min(calc(100% - 2 * var(--blog-inset)), calc(65rem - 2 * var(--blog-inset))); margin-inline: auto; }
.blog-results { padding-block: clamp(1.75rem, 4vw, 3rem); }
.blog-results p { margin: 0; color: var(--muted); line-height: 1.55; }
.blog-results ul { list-style: none; margin: 0; padding: 0; }
.blog-results li + li { margin-top: 1.25rem; }
.blog-results li a { display: inline-block; padding-block: .3rem; font-weight: 550; }
.blog-results li a:hover { text-decoration: underline; }
.blog-footer {
  display: grid;
  grid-template-columns: 1fr auto auto;
  margin-top: auto;
  border-top: 1px solid var(--line);
  padding: 1.25rem 0 max(1.25rem, env(safe-area-inset-bottom));
  gap: 1.25rem;
  color: var(--muted);
}
.blog-socials { grid-area: auto; flex-wrap: wrap; }
.blog-author { display: grid; justify-items: start; gap: .2rem; }
.author-name {
  color: var(--text);
  font: italic 1.45rem/1.25 "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
}
.author-site, .blog-footer small { font-size: .75rem; line-height: 1.5; }
.blog-author a:hover { text-decoration: underline; text-underline-offset: .2em; }
@media (max-width: 72rem) {
  .blog-footer { padding-inline-end: calc(var(--moon-size) + .5rem); }
}
@media (max-width: 44rem) {
  .blog-footer {
    grid-template-columns: minmax(0, 1fr);
    row-gap: .55rem;
    padding-inline-end: 0;
  }
  .blog-socials { gap: .25rem .5rem; }
  .blog-socials :deep(ul + ul::before) { display: none; }
  .blog-footer small { min-height: 2.5rem; display: flex; align-items: center; }
}
</style>

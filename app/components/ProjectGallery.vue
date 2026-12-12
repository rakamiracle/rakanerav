<script setup lang="ts">
import { projects, type GalleryProject, type ProjectGroup } from '~/data/projects'

const categories = ([
  { id: 'all', label: 'Semua' },
  { id: 'web', label: 'Proyek web' },
  { id: 'study', label: 'Studi UI' },
] as const).filter(category => category.id === 'all' || projects.some(project => project.group === category.id))
const selected = ref<ProjectGroup | 'all'>('all')
type ProjectId = GalleryProject['id']
const replacedIds: Record<string, ProjectId | undefined> = { ride: 'chatbot-hadist', metal: 'globerse' }
const savedOrder = useState<(string | { id: string })[]>('gallery-project-order', () => [])
const orderedProjects = computed(() => {
  const positions = new Map<string, number>()
  savedOrder.value.forEach((entry, index) => {
    // Older sessions stored whole cards and may still use their previous IDs.
    const id = typeof entry === 'string' ? entry : entry.id
    positions.set(replacedIds[id] ?? id, index)
  })
  const last = savedOrder.value.length
  return [...projects].sort((a, b) => (positions.get(a.id) ?? last) - (positions.get(b.id) ?? last))
})
const inCategory = (project: GalleryProject) => selected.value === 'all' || project.group === selected.value
const visibleProjects = computed(() => orderedProjects.value.filter(inCategory))
const gallery = useTemplateRef<HTMLElement>('gallery')
const front = ref<ProjectId | null>(null)
const announcement = ref('')
const motion = useProjectCardMotion(gallery)
const { draggingId, dragOffset, previewShift, startDrag, suppressCardClick, cancelDrag } = useProjectCardDrag(finishDrag, motion.cancel)

async function reveal(id: ProjectId, focusCard = false) {
  await nextTick()
  const card = gallery.value?.querySelector<HTMLElement>(`[data-project-id="${id}"]`)
  const row = card?.parentElement
  if (!row || !card) return
  if (focusCard) card.querySelector<HTMLButtonElement>('.card-surface')?.focus({ preventScroll: true })
  const bounds = card.getBoundingClientRect()
  const rail = row.getBoundingClientRect()
  if (bounds.left < rail.left) row.scrollBy({ left: bounds.left - rail.left })
  else if (bounds.right > rail.right) row.scrollBy({ left: bounds.right - rail.right })
}

async function reorder(id: ProjectId, destination: ProjectId) {
  const visible = [...visibleProjects.value]
  const from = visible.findIndex(project => project.id === id)
  const to = visible.findIndex(project => project.id === destination)
  if (from < 0 || to < 0 || from === to) return
  const before = motion.capture()
  const project = visible[from]!
  visible.splice(from, 1)
  visible.splice(to, 0, project)
  // Only fill slots from the active category when reordering a filtered row.
  let slot = 0
  savedOrder.value = orderedProjects.value.map(item => inCategory(item) ? visible[slot++]!.id : item.id)
  front.value = id
  announcement.value = `${project.title}, posisi ${to + 1} dari ${visible.length}.`
  await reveal(id, true)
  motion.settle(before)
}

async function finishDrag(id: ProjectId, destination: ProjectId | null) {
  if (destination && id !== destination) return reorder(id, destination)
  const before = motion.capture()
  await nextTick()
  motion.settle(before)
}

function stepCard(index: number, direction: number) {
  const cards = visibleProjects.value
  const neighbor = cards[index + direction]
  if (neighbor && cards[index]) reorder(cards[index].id, neighbor.id)
}

async function toggleFront(event: MouseEvent, id: ProjectId) {
  if (suppressCardClick(event)) return
  const before = motion.capture()
  front.value = front.value === id ? null : id
  if (front.value) await reveal(id)
  else await nextTick()
  motion.settle(before)
}

async function lowerFrontCard(event: KeyboardEvent) {
  if (!front.value || draggingId.value) return
  const card = (event.target as HTMLElement).closest('.project-card')
  card?.querySelector<HTMLButtonElement>('.card-surface')?.focus({ preventScroll: true })
  const before = motion.capture()
  front.value = null
  await nextTick()
  motion.settle(before)
}

function selectCategory(category: typeof selected.value) {
  cancelDrag()
  motion.cancel()
  front.value = null
  announcement.value = ''
  selected.value = category
}

function moveCategory(event: KeyboardEvent, index: number) {
  const count = categories.length
  const nextIndex: Record<string, number> = {
    ArrowRight: (index + 1) % count,
    ArrowLeft: (index + count - 1) % count,
    Home: 0,
    End: count - 1,
  }
  const next = nextIndex[event.key]
  if (next === undefined) return
  event.preventDefault()
  const tab = categories[next]!
  selectCategory(tab.id)
  document.getElementById(`gallery-tab-${tab.id}`)?.focus({ preventScroll: true })
}
</script>

<template>
  <div ref="gallery" class="gallery" @keydown.esc="lowerFrontCard">
    <div class="gallery-bar">
      <div class="gallery-tabs" role="tablist" aria-label="Kategori proyek">
        <button v-for="(category, index) in categories" :id="`gallery-tab-${category.id}`" :key="category.id"
          type="button" role="tab" :aria-controls="`gallery-panel-${category.id}`"
          :aria-selected="selected === category.id" :tabindex="selected === category.id ? 0 : -1"
          @click="selectCategory(category.id)" @keydown="moveCategory($event, index)">
          {{ category.label }}
        </button>
      </div>
      <p id="gallery-hint" class="gallery-hint">
        <span class="mouse-hint">Klik kartu untuk membawanya ke depan. Seret untuk mengatur urutan.</span>
        <span class="touch-hint">Ketuk kartu untuk membawanya ke depan. Tahan lalu seret untuk mengatur urutan.</span>
      </p>
    </div>
    <span class="gallery-status" role="status" aria-atomic="true">{{ announcement }}</span>

    <div v-for="category in categories" :id="`gallery-panel-${category.id}`" :key="category.id"
      role="tabpanel" :aria-labelledby="`gallery-tab-${category.id}`" :hidden="selected !== category.id">
      <div v-if="selected === category.id" class="project-row" :class="{ 'is-dragging': draggingId }" tabindex="0" role="region"
        :style="{ '--stack-depth': visibleProjects.length - 1 }"
        :aria-label="`Kartu proyek · ${category.label}`">
        <article v-for="(project, index) in visibleProjects" :key="project.id" class="project-card"
          :data-project-id="project.id"
          :class="[`card-${project.id}`, { 'is-front': front === project.id, 'is-moving': draggingId === project.id }]"
          :style="{ '--layer': index, '--drag-x': draggingId === project.id ? `${dragOffset}px` : `${previewShift[project.id] ?? 0}px` }">
          <button class="card-surface" type="button" :aria-label="`Atur kartu ${project.title}`"
            :aria-pressed="front === project.id" aria-keyshortcuts="ArrowLeft ArrowRight" aria-describedby="gallery-hint"
            @pointerdown="startDrag($event, project.id)" @click="toggleFront($event, project.id)"
            @keydown.left.prevent="stepCard(index, -1)" @keydown.right.prevent="stepCard(index, 1)" />
          <div class="card-cover" aria-hidden="true">
            <img v-if="project.id === 'portfolio'" class="site-shot" src="/images/rakanerav-preview.webp"
              alt="" width="720" height="330" loading="lazy" decoding="async">
            <template v-else-if="project.id === 'globerse'">
              <img class="globerse-preview" src="/images/globerse-preview.webp"
                alt="" width="990" height="450" loading="lazy" decoding="async">
              <span class="globerse-emblem">
                <span class="company-logo"><img src="/images/Globerse-Vertical.png" alt=""></span>
              </span>
            </template>
            <ProjectArtwork v-else :kind="project.id" />
          </div>
          <div class="card-caption">
            <h3>
              <a v-if="project.url" class="card-action" :href="project.url" target="_blank" rel="noopener noreferrer"
                :aria-label="`Kunjungi ${project.title} (tab baru)`">{{ project.title }}&nbsp;<span aria-hidden="true">↗</span></a>
              <template v-else>{{ project.title }}</template>
            </h3>
            <p>{{ project.detail }}</p>
          </div>
        </article>
      </div>
    </div>
    <NuxtLink class="browse-projects" to="/projects" lang="en">
      View all projects <span aria-hidden="true">→</span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.gallery { container-type: inline-size; }
.browse-projects {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  min-height: 2.75rem;
  margin-top: .35rem;
  color: #b7dad8;
  font-size: .9rem;
}
.browse-projects:hover { text-decoration: underline; text-underline-offset: .2em; }
.gallery-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .4rem 1rem; margin-bottom: .9rem; }
.gallery-tabs { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem; }
.gallery .gallery-hint { margin: 0; font-size: .78rem; line-height: 1.5; color: #aeb7bf; }
.touch-hint { display: none; }
@media (pointer: coarse) {
  .mouse-hint { display: none; }
  .touch-hint { display: inline; }
}
.gallery-status { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); }
.gallery-tabs button {
  padding: .5rem .85rem; min-height: 2.5rem;
  border: 0; border-radius: .5rem; background: transparent;
  color: #aeb6bd; font: inherit; font-size: .86rem; cursor: pointer;
}
.gallery-tabs button[aria-selected="true"] { background: #2b3239; color: #f5f7f8; }
.gallery-tabs button:hover { color: #fff; }
.gallery-tabs button:focus-visible { outline: 2px solid #afd6d4; outline-offset: -2px; }
.project-row {
  --overlap: clamp(3rem, 8.5cqi, 7rem);
  --rise: .18rem;
  --caption-pad: clamp(.9rem, 1.65cqi, 1.6rem);
  display: flex;
  isolation: isolate;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-color: #64717d transparent;
  scrollbar-width: thin;
  padding-block: calc(.45rem + var(--stack-depth) * var(--rise)) .75rem;
}
.project-row:focus-visible { outline: 2px solid #afd6d4; outline-offset: 3px; border-radius: .85rem; }
@property --project-card-lift {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
.project-card {
  position: sticky; inset-inline-start: 0; isolation: isolate; display: flex; align-items: end;
  flex: 0 0 min(86%, clamp(11rem, 20.5cqi, 18rem));
  --project-card-lift: 0px;
  transform: translate(var(--drag-x), calc(-1 * var(--layer) * var(--rise) - var(--project-card-lift)));
  transform-origin: left top;
  min-height: clamp(12.5rem, 18cqi, 16rem);
  scroll-snap-align: start;
  overflow: hidden; min-width: 0; border-radius: .85rem;
  background: #253039; color: #f8f9fa;
}
.project-card + .project-card {
  margin-inline-start: calc(-1 * var(--overlap));
  box-shadow: -8px 2px 16px -7px #030609b3;
}
.project-card.is-front {
  position: relative; inset-inline-start: auto; z-index: 2;
  --project-card-lift: 3px;
  --card-edge: #cadecf80;
  box-shadow: 0 6px 14px -5px #060a1099;
}
.project-card:has(.card-action:focus-visible),
.project-row:has(.is-front) .project-card:has(:focus-visible) { z-index: 3; }
.project-row.is-dragging { scroll-snap-type: none; }
.is-dragging .project-card { position: relative; inset-inline-start: auto; user-select: none; }
.project-row .project-card.is-moving {
  z-index: 4;
  --project-card-lift: 5px;
  box-shadow: 0 8px 18px -4px #060a10ad;
}
@media (prefers-reduced-motion: no-preference) {
  .project-card { transition: box-shadow 160ms ease-out; }
  .project-card.is-moving { transition: --project-card-lift 140ms ease-out, box-shadow 160ms ease-out; }
  .is-dragging .project-card:not(.is-moving) {
    transition: transform 200ms cubic-bezier(.2, .75, .25, 1), box-shadow 160ms ease-out;
  }
}
.card-surface {
  position: absolute; inset: 0; width: 100%; height: 100%; padding: 0;
  border: 0; border-radius: inherit; background: transparent; cursor: grab;
  user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent;
}
.card-surface:active { cursor: grabbing; }
.card-surface:focus-visible { outline: 2px solid #cbe9e3; outline-offset: -4px; }
.card-cover, .project-card::before, .project-card::after { position: absolute; inset: 0; pointer-events: none; }
.card-cover { z-index: -3; overflow: hidden; }
.project-card::before {
  content: ''; z-index: -1;
  background: linear-gradient(to top, var(--shade, #10181e) 0%, transparent 84%);
}
.project-card::after { content: ''; z-index: 1; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--card-edge, #ffffff1c); }
.card-caption { padding: var(--caption-pad); pointer-events: none; }
.project-card:not(:last-child, .is-front, .is-moving) .card-caption {
  padding-inline-end: calc(var(--caption-pad) + var(--overlap));
}
.card-caption h3 { margin: 0; font-size: clamp(1.1rem, 1.7cqi, 1.4rem); line-height: 1.12; letter-spacing: -.046em; font-weight: 550; }
.card-caption p { max-width: 41ch; margin: .45rem 0 0; color: #ebedf0; font-size: clamp(.78rem, 1.1cqi, .9rem); line-height: 1.45; text-wrap: pretty; }
.card-action { position: relative; z-index: 1; pointer-events: auto; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; font: inherit; letter-spacing: inherit; cursor: pointer; }
.card-action > span { display: inline-block; margin-left: .15em; font-size: .72em; vertical-align: .1em; color: #d5e8e7; }
.card-action:focus-visible { outline: 2px solid #cbe9e3; outline-offset: 2px; }
@media (hover: hover) { .card-action:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .18em; } }
.card-portfolio, .card-chatbot-hadist, .card-globerse { flex-basis: min(88%, clamp(16rem, 30.5cqi, 26rem)); }
.card-portfolio { --shade: #102120; }
.card-portfolio .card-cover { background: linear-gradient(135deg, #aec7b7, #60867e 72%, #4c6a67); }
.site-shot {
  position: absolute; top: 13%; right: -3%; width: 67%; height: auto; border-radius: .4rem;
  transform: rotate(-4deg); box-shadow: 0 10px 28px #0e26294d;
}
.card-portfolio::before { background: linear-gradient(25deg, #142826 2%, #203734f2 26%, #2037344d 58%, transparent 76%); }
.card-kiosana { --shade: #391b1b; }
.card-education { --shade: #242239; }
.card-chatbot-hadist { --shade: #112c2e; }
.card-globerse {
  flex-direction: column;
  align-items: stretch;
  background: #10212d;
}
.card-globerse::before { display: none; }
.card-globerse .card-cover {
  --emblem-size: clamp(5.5rem, 10cqi, 6.75rem);
  position: relative;
  display: grid;
  place-items: center;
  flex: 1 0 auto;
  margin: .5rem .5rem 0;
  border-radius: .4rem .4rem 0 0;
  /* The navbar occupies the first 6% of the screenshot width. */
  padding-block: calc(6% + .3rem) .45rem;
  min-height: calc(var(--emblem-size) + 2.5rem);
  aspect-ratio: 2.2;
}
.globerse-preview {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  opacity: .44;
  filter: saturate(.65);
  mask-image: linear-gradient(to bottom, #000 32%, #000c 62%, transparent);
}
.globerse-emblem {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  width: var(--emblem-size);
  aspect-ratio: 1;
  border-radius: 26%;
  background: linear-gradient(145deg, #deeff44a, #c1dde314 70%);
  backdrop-filter: blur(9px);
  box-shadow: inset 0 0 0 1px #d7eef42b, inset 0 1px #e3f5fa55, 0 5px 16px #04121c4d;
}
.globerse-emblem .company-logo { width: 78%; height: auto; aspect-ratio: 1; }
.card-globerse .company-logo img { width: 153%; left: -27%; }
.card-globerse .card-caption { padding-top: .5rem; }
.card-globerse .card-caption p { color: #bed0da; line-height: 1.55; }
@container (max-width: 28rem) {
  .gallery-tabs { gap: 0; }
  .gallery-tabs button { padding-inline: .65rem; min-height: 2.75rem; }
  .project-card:last-child { flex-basis: 100%; }
  .card-portfolio::before { background: linear-gradient(to top, #142826 6%, #203734dc 34%, transparent 75%); }
}
@container (max-width: 16rem) {
  .gallery-tabs button { padding-inline: .45rem; font-size: .8rem; }
}
</style>

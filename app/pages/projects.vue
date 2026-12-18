<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Projects — Raka Sabri',
  description: 'Explore Raka Sabri’s work on Globerse, web interfaces, and a chatbot for learning about hadith.',
})

const featured = projects.find(project => project.id === 'globerse' && project.url)
const moreProjects = projects.filter(project => project !== featured)
const detailsOpen = ref(false)
</script>

<template>
  <section class="projects-page" lang="en" aria-labelledby="projects-heading">
    <BackHomeLink to="/#proyek">Project directory</BackHomeLink>
    <div class="page-heading">
      <h1 id="projects-heading">Projects</h1>
      <span class="project-count">{{ projects.length }} {{ projects.length === 1 ? 'project' : 'projects' }}</span>
    </div>

    <article v-if="featured" :id="`project-${featured.id}`" class="spotlight" aria-labelledby="featured-title">
      <div class="spotlight-copy">
        <div>
          <p class="project-role">Technical Team Lead</p>
          <h2 id="featured-title">{{ featured.catalogueTitle }}</h2>
          <p class="overview">{{ featured.overview }}</p>
        </div>
        <a class="visit-link" :href="featured.url" target="_blank" rel="noopener noreferrer"
          :aria-label="`Visit ${featured.catalogueTitle} (opens in a new tab)`">
          Visit {{ featured.catalogueTitle }} <ExternalArrow />
        </a>
      </div>
      <div class="spotlight-preview">
        <div class="preview-frame">
          <GloberseLivePreview />
        </div>
      </div>
      <div class="project-details" :class="{ 'is-open': detailsOpen }">
        <button class="details-toggle" type="button" aria-controls="globerse-contributions"
          :aria-expanded="detailsOpen" @click="detailsOpen = !detailsOpen">
          <span>Role &amp; contributions</span>
          <svg class="details-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path class="details-icon-vertical" d="M12 5v14" />
          </svg>
        </button>
        <div id="globerse-contributions" class="details-panel" :aria-hidden="!detailsOpen" :inert="!detailsOpen">
          <div class="details-clip">
            <dl class="details-content">
              <div>
                <dt>Role</dt>
                <dd>Technical Team Lead, setting the product’s technical direction and development standards with the team.</dd>
              </div>
              <div>
                <dt>Technical</dt>
                <dd>Designed the architecture, developed the front end and back end, and added support for five languages.</dd>
              </div>
              <div>
                <dt>Non-technical</dt>
                <dd>Mentored developers, led knowledge-sharing sessions, and worked across teams to deliver features.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </article>

    <section v-if="moreProjects.length" class="project-list" aria-labelledby="more-projects-heading">
      <h2 id="more-projects-heading">{{ featured ? 'More projects' : 'All projects' }}</h2>
      <article v-for="project in moreProjects" :id="`project-${project.id}`" :key="project.id" class="project-row">
        <div class="thumbnail" aria-hidden="true">
          <GloberseLivePreview v-if="project.id === 'globerse'" />
          <ProjectArtwork v-else :kind="project.id" />
        </div>
        <div class="project-copy">
          <h3>
            <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer"
              :aria-label="`Visit ${project.catalogueTitle} (opens in a new tab)`">
              {{ project.catalogueTitle }} <ExternalArrow />
            </a>
            <template v-else>{{ project.catalogueTitle }}</template>
          </h3>
          <p class="overview">{{ project.overview }}</p>
        </div>
      </article>
    </section>
  </section>
</template>

<style scoped>
.projects-page {
  max-width: 70rem;
  margin-inline: auto;
  padding: clamp(1.25rem, 2.5vw, 2.5rem) var(--inset) clamp(4rem, 8vw, 7rem);
}
.page-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin: clamp(1.25rem, 3vw, 2.5rem) 0 clamp(1.5rem, 3vw, 2.5rem);
  padding-bottom: clamp(1rem, 2vw, 1.6rem);
  border-bottom: 1px solid #2a343b;
}
h1 {
  margin: 0;
  padding: 0;
  font-size: clamp(2.7rem, 5.5vw, 4.5rem);
  font-weight: 500;
  letter-spacing: -.065em;
  line-height: 1;
}
.project-count {
  flex: none;
  color: #8f9da6;
  font: .75rem/1.4 var(--mono);
}
.spotlight {
  display: grid;
  grid-template-columns: minmax(17rem, .82fr) minmax(0, 1.18fr);
  overflow: hidden;
  border: 1px solid #314049;
  border-radius: 1.45rem;
  background: #101a1e;
  box-shadow: inset 0 1px #ffffff0c, 0 1.25rem 3rem #0003;
}
.spotlight-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2rem;
  padding: clamp(1.5rem, 3.5vw, 3rem);
}
.project-role {
  margin: 0 0 1.1rem;
  color: #a7c5c1;
  font: .76rem/1.5 var(--mono);
}
.spotlight h2 {
  margin: 0;
  color: #f3f7f6;
  font-size: clamp(2.2rem, 4vw, 3.6rem);
  font-weight: 520;
  letter-spacing: -.06em;
  line-height: 1.05;
}
.overview { margin: 0; color: #acb9be; font-size: .95rem; line-height: 1.65; }
.spotlight .overview { max-width: 36ch; margin-top: 1.15rem; }
.visit-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .7rem;
  min-height: 2.75rem;
  padding: .65rem 1.15rem;
  border: 1px solid #e1f1ed;
  border-radius: 999px;
  background: #d7e9e4;
  color: #1a302d;
  font-size: .88rem;
  font-weight: 600;
  box-shadow: inset 0 1px #ffffffb3, 0 2px 8px #0002;
}
.spotlight-preview {
  position: relative;
  display: grid;
  align-content: center;
  min-width: 0;
  min-height: 20rem;
  padding: clamp(1.5rem, 3.5vw, 3rem);
  border-left: 1px solid #ffffff12;
  background-color: #1a3036;
  background-image:
    linear-gradient(#d5f1e30d 1px, transparent 1px),
    linear-gradient(90deg, #d5f1e30d 1px, transparent 1px),
    radial-gradient(ellipse at 85% 0%, #456865, transparent 65%);
  background-size: 2.5rem 2.5rem, 2.5rem 2.5rem, auto;
}
.preview-frame {
  aspect-ratio: 1.8;
  overflow: hidden;
  border: 1px solid #c4ded44d;
  border-radius: .85rem;
  background: #12212a;
  box-shadow: 0 1.5rem 3rem #06101580, 0 2px 8px #06101566;
}
.preview-frame :deep(iframe) {
  width: 285.714%;
  height: 285.714%;
  transform: scale(.35);
}
.project-details {
  grid-column: 1 / -1;
  min-width: 0;
  border-top: 1px solid #ffffff18;
}
.details-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 1rem;
  min-height: 3.75rem;
  padding: .8rem clamp(1.5rem, 3.5vw, 3rem);
  border: 0;
  background: transparent;
  color: #d7e8e4;
  font-family: inherit;
  font-size: .9rem;
  font-weight: 550;
  text-align: left;
  cursor: pointer;
}
.details-toggle:focus-visible { outline: 2px solid var(--cyan); outline-offset: -4px; }
.details-icon { flex: none; color: #a7c5c1; }
.details-icon-vertical { transform-origin: center; }
.project-details.is-open .details-icon-vertical { transform: scaleY(0); }
.details-panel { display: grid; grid-template-rows: 0fr; opacity: 0; }
.project-details.is-open .details-panel { grid-template-rows: 1fr; opacity: 1; }
.details-clip { min-height: 0; overflow: hidden; }
@media (prefers-reduced-motion: no-preference) {
  .details-panel { transition: grid-template-rows .32s cubic-bezier(.2, .75, .25, 1), opacity .22s ease; }
  .details-icon-vertical { transition: transform .22s ease; }
}
.details-content {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem 2.5rem;
  margin: 0;
  padding: .15rem clamp(1.5rem, 3.5vw, 3rem) clamp(1.5rem, 3.5vw, 3rem);
}
.details-content dt { color: #a7c5c1; font: .75rem/1.5 var(--mono); }
.details-content dd { margin: .55rem 0 0; color: #acb9be; font-size: .9rem; line-height: 1.6; }
.project-list { margin-top: clamp(2.5rem, 5vw, 4rem); }
.project-list > h2 {
  margin: 0 0 1rem;
  color: #d8e4e3;
  font-size: 1rem;
  font-weight: 550;
  letter-spacing: -.015em;
}
.project-row {
  display: grid;
  grid-template-columns: minmax(12rem, .8fr) minmax(0, 1.5fr);
  overflow: hidden;
  border: 1px solid #2a393e;
  border-radius: 1.25rem;
  background: #111a1d;
}
.project-row + .project-row { margin-top: .8rem; }
.thumbnail {
  --artwork-center-y: 50%;
  display: grid;
  min-height: 12rem;
  overflow: hidden;
  border-right: 1px solid #ffffff12;
  background: #152c2e;
}
.project-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: .7rem;
  padding: clamp(1.4rem, 3vw, 2.5rem);
}
.project-copy h3 {
  margin: 0;
  color: #f0f5f4;
  font-size: clamp(1.4rem, 2.2vw, 1.9rem);
  font-weight: 530;
  letter-spacing: -.045em;
  line-height: 1.15;
}
.project-copy h3 a { display: inline-flex; align-items: center; gap: .35em; min-height: 2.75rem; color: inherit; }
.project-copy .overview { max-width: 52ch; }
@media (hover: hover) {
  .visit-link:hover { background: #e9f4f0; }
  .project-copy h3 a:hover { text-decoration: underline; text-underline-offset: .2em; }
}
@media (max-width: 44rem) {
  .page-heading { margin-top: 1.5rem; }
  .spotlight { grid-template-columns: minmax(0, 1fr); }
  .spotlight-preview {
    grid-row: 1;
    min-height: 0;
    padding: clamp(1.2rem, 5vw, 2rem);
    border-left: 0;
    border-bottom: 1px solid #ffffff12;
  }
  .spotlight-copy { gap: 1.5rem; }
  .details-content { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
  .project-row { grid-template-columns: minmax(0, 1fr); }
  .thumbnail {
    min-height: 0;
    aspect-ratio: 2.2;
    border-right: 0;
    border-bottom: 1px solid #ffffff12;
  }
  .project-copy { padding: 1.35rem 1.5rem 1.6rem; }
}
</style>

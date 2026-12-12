<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Projects — Raka Sabri',
  description: 'Explore Raka Sabri’s work on Globerse, web interfaces, and a chatbot for learning about hadith.',
})

const featured = projects.find(project => project.id === 'globerse' && project.url)
const moreProjects = projects.filter(project => project !== featured)
const screenshots = {
  globerse: '/images/globerse-preview.webp',
  portfolio: '/images/rakanerav-preview.webp',
}
</script>

<template>
  <section class="projects-page" lang="en" aria-labelledby="projects-heading">
    <BackHomeLink to="/#proyek">Project directory</BackHomeLink>
    <h1 id="projects-heading">Projects</h1>

    <article v-if="featured" :id="`project-${featured.id}`" class="spotlight" aria-labelledby="featured-title">
      <div class="spotlight-copy">
        <p class="project-role">Technical Team Lead</p>
        <h2 id="featured-title">{{ featured.catalogueTitle }}</h2>
        <p class="overview">{{ featured.overview }}</p>
        <a class="visit-link" :href="featured.url" target="_blank" rel="noopener noreferrer"
          :aria-label="`Visit ${featured.catalogueTitle} (opens in a new tab)`">
          Visit {{ featured.catalogueTitle }} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="spotlight-preview">
        <img :src="screenshots.globerse" width="990" height="450" alt="Globerse scholarship platform homepage">
      </div>
    </article>

    <section v-if="moreProjects.length" class="project-list" aria-labelledby="more-projects-heading">
      <h2 id="more-projects-heading">{{ featured ? 'More projects' : 'All projects' }}</h2>
      <article v-for="project in moreProjects" :id="`project-${project.id}`" :key="project.id" class="project-row">
        <div class="thumbnail" aria-hidden="true">
          <img v-if="project.id === 'portfolio' || project.id === 'globerse'" :src="screenshots[project.id]"
            alt="" loading="lazy" decoding="async">
          <ProjectArtwork v-else :kind="project.id" />
        </div>
        <h3>
          <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer"
            :aria-label="`Visit ${project.catalogueTitle} (opens in a new tab)`">
            {{ project.catalogueTitle }} <span aria-hidden="true">↗</span>
          </a>
          <template v-else>{{ project.catalogueTitle }}</template>
        </h3>
        <p class="overview">{{ project.overview }}</p>
      </article>
    </section>
  </section>
</template>

<style scoped>
.projects-page {
  max-width: 66rem;
  margin-inline: auto;
  padding: clamp(1rem, 2.4vw, 2.25rem) var(--inset) clamp(3rem, 7vw, 6rem);
}
h1 {
  margin: clamp(.85rem, 2.5vw, 1.75rem) 0 clamp(1.5rem, 3vw, 2.5rem);
  padding: 0;
  font-size: clamp(2.8rem, 5.6vw, 4.75rem);
}

.spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  overflow: hidden;
  border: 1px solid #2a333d;
  border-radius: 1rem;
  background: #11171d;
}
.spotlight-copy { align-self: center; padding: clamp(1.1rem, 3vw, 2.4rem); }
.project-role { margin: 0 0 .7rem; color: #b2d7d4; font: .78rem/1.5 var(--mono); }
.spotlight h2 { margin: 0; font-size: clamp(2rem, 3.4vw, 3.15rem); font-weight: 530; letter-spacing: -.055em; line-height: 1.08; }
.overview { margin: 0; color: #b4bcc5; font-size: .95rem; line-height: 1.6; }
.spotlight .overview { max-width: 42ch; margin-top: .85rem; }
.visit-link {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  min-height: 2.75rem;
  margin-top: .9rem;
  padding-inline: 1rem;
  border-radius: 2rem;
  background: #d5e6e3;
  color: #162827;
  font-size: .86rem;
  font-weight: 550;
}
.spotlight-preview {
  display: grid;
  align-content: center;
  padding: clamp(1.2rem, 3vw, 2.7rem);
  background: radial-gradient(ellipse at top right, #37535c, #213743 55%, #182933);
}
.spotlight-preview img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: .5rem;
  box-shadow: 0 0 0 1px #ffffff26, 0 .85rem 2rem -.55rem #071016aa;
}
.project-list { margin-top: clamp(2rem, 5vw, 3.75rem); }
.project-list h2 { margin: 0 0 .85rem; font-size: clamp(1.25rem, 2vw, 1.55rem); font-weight: 520; letter-spacing: -.035em; }
.project-row {
  display: grid;
  grid-template-columns: clamp(6rem, 11vw, 8.5rem) minmax(10rem, .8fr) minmax(0, 1.4fr);
  align-items: center;
  gap: clamp(1rem, 2.4vw, 2rem);
  padding-block: clamp(.95rem, 2vw, 1.35rem);
  border-top: 1px solid var(--line);
}
.thumbnail {
  --artwork-center-y: 50%;
  display: grid;
  aspect-ratio: 1.8;
  border-radius: .5rem;
  overflow: hidden;
  background: #15232d;
}
.thumbnail img { width: 100%; height: 100%; display: block; object-fit: contain; }
.project-row h3 { margin: 0; font-size: clamp(1.06rem, 1.7vw, 1.32rem); font-weight: 540; line-height: 1.3; letter-spacing: -.035em; }
.project-row h3 a { display: inline-flex; align-items: center; gap: .35em; min-height: 2.75rem; color: #d4e8e5; }
.project-row h3 span { font-size: .8em; }
.project-row .overview { max-width: 52ch; }
@media (hover: hover) {
  .visit-link:hover { background: #e9f3f0; }
  .project-row h3 a:hover { text-decoration: underline; text-underline-offset: .2em; }
}
@media (max-width: 44rem) {
  .spotlight { grid-template-columns: minmax(0, 1fr); }
  .spotlight-preview { grid-row: 1; padding: clamp(1rem, 4vw, 2rem); }
  .project-row { grid-template: "photo title" auto "photo description" auto / clamp(3.5rem, 17vw, 6rem) minmax(0, 1fr); gap: .3rem .9rem; }
  .thumbnail { grid-area: photo; align-self: start; aspect-ratio: 1.25; }
  .project-row h3 { grid-area: title; }
  .project-row .overview { grid-area: description; }
  .project-row h3 a { min-height: 1.75rem; }
}
</style>

<script setup lang="ts">
const portraitViewer = useTemplateRef<HTMLDialogElement>('portraitViewer')
const portraitButton = useTemplateRef<HTMLButtonElement>('portraitButton')

const previousRoles = [
  {
    company: 'Urwah Solusi Teknologi',
    role: 'Front-End Developer & UI/UX Designer',
    description: 'Saya merancang wireframe dan prototipe, lalu bekerja bersama tim backend untuk mewujudkannya dalam antarmuka web yang responsif.',
  },
  {
    company: 'FlashsoftIndonesia',
    role: 'Programmer',
    description: 'Saya membangun tampilan aplikasi dan situs web dengan HTML, CSS, dan JavaScript.',
  },
]

function followPointer(event: PointerEvent) {
  const button = portraitButton.value
  if (!button || event.pointerType !== 'mouse') return
  const bounds = button.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  button.style.setProperty('--portrait-x', `${x * 4}%`)
  button.style.setProperty('--portrait-y', `${y * 2}%`)
}

function centerPortrait() {
  portraitButton.value?.style.removeProperty('--portrait-x')
  portraitButton.value?.style.removeProperty('--portrait-y')
}

useSeoMeta({
  title: 'Tentang Raka Sabri — rakanerav',
  description: 'Kenali Raka Sabri, fullstack engineer di Globerse, dari pengalaman merancang antarmuka hingga proyek web yang ia bangun.',
})
</script>

<template>
  <article class="about-page" aria-labelledby="about-title">
    <BackHomeLink />

    <header class="about-intro">
      <div class="about-heading">
        <p class="about-label">Tentang saya</p>
        <h1 id="about-title">Raka Sabri<span>.</span></h1>
      </div>
      <div class="about-intro-copy">
        <p class="about-lead"><span class="about-role">Saya fullstack engineer di <a href="https://globerse.org">Globerse</a>, berbasis di Jakarta.</span> <span class="about-bio">Saya senang mengikuti sebuah ide dari sketsa di Figma sampai menjadi aplikasi yang bisa dipakai.</span></p>
        <div class="about-links">
          <NuxtLink class="about-projects-link" to="/#proyek">Jelajahi portofolio <span aria-hidden="true">→</span></NuxtLink>
          <a class="about-profile-link" href="https://www.linkedin.com/in/rakasabri">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <button ref="portraitButton" type="button" class="about-photo" aria-label="Lihat foto Raka utuh"
        aria-haspopup="dialog" aria-controls="portrait-viewer" @click="portraitViewer?.showModal()"
        @pointermove="followPointer" @pointerleave="centerPortrait">
        <span class="about-photo-crop">
          <img class="about-portrait" src="/images/about_me.jpg" width="1170" height="1876"
            alt="">
        </span>
        <span class="portrait-expand" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/>
          </svg>
        </span>
      </button>
    </header>

    <dialog ref="portraitViewer" id="portrait-viewer" class="portrait-viewer"
      aria-label="Foto Raka Sabri" @click.self="portraitViewer?.close()"
      @close="portraitButton?.focus({ preventScroll: true })">
      <button class="portrait-close" type="button" autofocus aria-label="Tutup foto" @click="portraitViewer?.close()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18"/>
        </svg>
      </button>
      <img class="portrait-full" src="/images/about_me.jpg" width="1170" height="1876"
        alt="Potret Raka Sabri di depan cermin">
    </dialog>

    <section class="about-chapter" aria-labelledby="experience-title">
      <h2 id="experience-title">Pengalaman</h2>
      <div class="experience-list">
        <section class="current-job" aria-labelledby="current-experience">
          <h3 id="current-experience" class="experience-status">Saat ini</h3>
          <h4>Globerse</h4>
          <p class="experience-role">Fullstack Engineer</p>
          <p class="experience-description">Saya mengerjakan antarmuka aplikasi web dan logika di server.</p>
        </section>
        <section class="previous-jobs" aria-labelledby="previous-experience">
          <h3 id="previous-experience" class="experience-status">Sebelumnya</h3>
          <details v-for="job in previousRoles" :key="job.company">
            <summary>
              <span>{{ job.company }}<span class="experience-role">{{ job.role }}</span></span>
            </summary>
            <p class="experience-description">{{ job.description }}</p>
          </details>
        </section>
      </div>
    </section>

    <section class="about-chapter about-story" aria-labelledby="story-title">
      <h2 id="story-title">Di balik portofolio</h2>
      <div>
        <p>Di Kiosana Web, saya merancang antarmuka sekaligus menulis kode untuk tampilannya. Untuk sebuah situs edukasi, saya memakai Laravel dan Tailwind CSS.</p>
        <p>Portofolio ini saya bangun dengan Nuxt dan Vue. Di sini saya bisa mencoba hal-hal kecil yang membuat saya penasaran. Apa yang membuat sebuah badge terlihat seperti logam? Bagaimana rasanya berpindah tab dengan satu geseran jari? Hasil percobaan itu bisa kamu coba sendiri di beranda.</p>
      </div>
    </section>
  </article>
</template>

<style scoped>
.about-page {
  --about-accent: #acd8d5;
  --about-body: #bcc5cd;
  width: min(100%, 68rem);
  margin-inline: auto;
  padding: clamp(1.5rem, 3.2vw, 3.4rem) clamp(1.15rem, 4.5vw, 5rem) clamp(3rem, 7vw, 6rem);
}
.about-profile-link:hover { color: var(--text); }
.about-intro {
  display: grid;
  grid-template-areas: "heading photo" "copy photo";
  grid-template-columns: minmax(0, 1fr) minmax(13rem, 18rem);
  gap: 1.15rem clamp(2rem, 4vw, 4rem);
  padding-block: clamp(1.4rem, 2.5vw, 2.5rem) clamp(2.5rem, 4vw, 4rem);
}
.about-heading { grid-area: heading; align-self: end; }
.about-intro-copy { grid-area: copy; }
.about-label {
  font-family: var(--mono);
  font-size: .76rem;
  margin: 0 0 1rem;
  letter-spacing: .095em;
  text-transform: uppercase;
  color: var(--about-accent);
}
.about-page h1 {
  margin: 0;
  padding: 0;
  font-size: clamp(3.4rem, 6.15vw, 6rem);
  font-weight: 490;
  line-height: 1;
  letter-spacing: -.074em;
}
.about-page h1 span { color: var(--about-accent); }
.about-lead {
  max-width: 39ch;
  margin: 0;
  color: var(--about-body);
  font-size: clamp(1.08rem, 1.45vw, 1.35rem);
  line-height: 1.55;
  letter-spacing: -.022em;
}
.about-lead a { color: var(--text); text-decoration: underline; text-underline-offset: .18em; text-decoration-color: #617b7e; }
.about-links { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1.4rem; margin-top: 1.65rem; }
.about-links a { display: inline-flex; align-items: center; gap: .5rem; min-height: 2.65rem; font-size: .9rem; }
.about-projects-link { padding: .6rem 1rem; border-radius: 2rem; background: #d0e4df; color: #182b29; font-weight: 580; }
.about-projects-link:hover { background: #e0efeb; }
.about-profile-link { color: var(--about-body); }
@property --portrait-rim-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.about-photo {
  --rim-width: 2px;
  --frame-radius: .7rem;
  grid-area: photo;
  align-self: center;
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 0;
  border: 0;
  cursor: zoom-in;
  border-radius: var(--frame-radius);
  background: conic-gradient(
    from var(--portrait-rim-angle, 0deg),
    #384748 0deg 279deg,
    #759492 308deg,
    #d4ece6 331deg,
    var(--about-accent) 338deg,
    #384748 360deg
  );
}
.about-photo-crop {
  position: absolute;
  inset: var(--rim-width);
  overflow: hidden;
  border-radius: calc(var(--frame-radius) - var(--rim-width));
  background: #11171d;
}
@media (prefers-reduced-motion: no-preference) {
  .about-photo { animation: portrait-rim-orbit 9s linear infinite; }
}
@keyframes portrait-rim-orbit {
  from { --portrait-rim-angle: 0deg; }
  to { --portrait-rim-angle: 360deg; }
}
.about-portrait {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
  transform: scale(1.32);
  transform-origin: 47% 92%;
}
@media (prefers-reduced-motion: no-preference) {
  .about-portrait {
    animation: portrait-drift 6s ease-in-out -2s infinite alternate;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .about-portrait {
    translate: var(--portrait-x, 0%) var(--portrait-y, 0%);
    transition: translate .28s ease-out;
  }
}
@keyframes portrait-drift {
  from { transform: translate(-.8%, .6%) scale(1.32); }
  to { transform: translate(1.2%, -.6%) scale(1.4); }
}
.portrait-expand, .portrait-close {
  position: absolute;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid #ffffff40;
  color: #fff;
  background: rgb(13 19 23 / 82%);
}
.portrait-expand {
  right: .4rem;
  bottom: .4rem;
  width: 1.6rem;
  height: 1.6rem;
  pointer-events: none;
}
.about-photo:focus-visible, .portrait-close:focus-visible {
  outline: 2px solid var(--about-accent);
  outline-offset: 3px;
}
.portrait-viewer {
  position: fixed;
  inset: 0;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  place-items: center;
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: max(3.75rem, env(safe-area-inset-top)) 1rem max(1.25rem, env(safe-area-inset-bottom));
  border: 0;
  background: transparent;
  overscroll-behavior: contain;
  opacity: 0;
}
.portrait-viewer[open] {
  display: grid;
  opacity: 1;
}
.portrait-viewer::backdrop { background: rgb(5 9 13 / 92%); }
:global(html:has(#portrait-viewer[open])) { overflow: hidden; }
.portrait-close {
  top: max(.65rem, env(safe-area-inset-top));
  right: max(1rem, env(safe-area-inset-right));
  width: 2.75rem;
  height: 2.75rem;
  z-index: 1;
  cursor: pointer;
}
.portrait-full {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  border-radius: .5rem;
}
@media (prefers-reduced-motion: no-preference) {
  .portrait-viewer {
    transition: opacity .2s ease, display .2s allow-discrete, overlay .2s allow-discrete;
  }
  .portrait-viewer::backdrop {
    opacity: 0;
    transition: opacity .2s ease, display .2s allow-discrete, overlay .2s allow-discrete;
  }
  .portrait-viewer[open]::backdrop { opacity: 1; }
  .portrait-viewer[open] .portrait-full { animation: portrait-reveal .25s ease-out; }
  @starting-style {
    .portrait-viewer[open], .portrait-viewer[open]::backdrop { opacity: 0; }
  }
}
@keyframes portrait-reveal {
  from { transform: scale(.94); }
  to { transform: scale(1); }
}
.about-chapter {
  display: grid;
  grid-template-columns: minmax(11rem, 1fr) minmax(0, 2.2fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  padding-top: clamp(1.65rem, 3vw, 2.8rem);
  border-top: 1px solid #2c353d;
}
.about-chapter h2 { margin: 0; font-size: clamp(1.35rem, 2vw, 1.85rem); font-weight: 530; letter-spacing: -.045em; }
.experience-status { margin: 0; color: #b6b8bd; font: italic 400 .94rem/1.4 Georgia, serif; }
.current-job {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "company status" "role role" "description description";
  column-gap: 1rem;
  align-items: baseline;
}
.current-job .experience-status { grid-area: status; }
.current-job h4 { grid-area: company; margin: 0; font-size: clamp(1.5rem, 2.4vw, 2rem); line-height: 1.1; font-weight: 520; letter-spacing: -.045em; }
.current-job .experience-role { grid-area: role; margin: .35rem 0 .8rem; color: #d1d5d9; font-size: .95rem; }
.current-job .experience-description { grid-area: description; }
.experience-description, .about-story p { margin: 0; max-width: 65ch; color: var(--about-body); line-height: 1.65; }
.previous-jobs { margin-top: clamp(1.6rem, 3vw, 2.3rem); }
.previous-jobs .experience-status { display: flex; align-items: center; gap: .8rem; margin-bottom: .25rem; }
.previous-jobs .experience-status::after { content: ""; flex: 1; border-top: 1px solid var(--line); }
.previous-jobs details + details { border-top: 1px solid var(--line); }
.previous-jobs summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: .85rem 0;
  color: #d4d9e0;
  font-size: 1.02rem;
  font-weight: 540;
  list-style: none;
  cursor: pointer;
}
.previous-jobs summary::-webkit-details-marker { display: none; }
.previous-jobs summary::after {
  content: "";
  flex: none;
  width: .45rem;
  height: .45rem;
  margin-inline-end: .35rem;
  border: solid var(--muted);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
.previous-jobs details[open] summary::after { transform: rotate(225deg); }
.previous-jobs summary:hover { color: var(--text); }
.previous-jobs summary:focus-visible { outline: 2px solid var(--about-accent); outline-offset: 2px; border-radius: .3rem; }
.previous-jobs .experience-role { display: block; margin-top: .2rem; color: var(--muted); font-size: .875rem; font-weight: 400; line-height: 1.45; }
.previous-jobs .experience-description { padding-bottom: 1rem; }
.about-story { margin-top: clamp(1.4rem, 2.5vw, 2.5rem); }
.about-story p + p { margin-top: .9rem; }
@media (max-width: 720px) {
  .about-intro {
    grid-template-areas:
      "heading photo"
      "role    photo"
      "bio     bio"
      "links   links";
    grid-template-columns: minmax(0, 1fr) clamp(6rem, 32vw, 9.5rem);
    column-gap: clamp(.8rem, 4vw, 1.4rem);
    row-gap: .5rem;
    padding-block: 1.25rem 2rem;
  }
  .about-intro-copy, .about-lead { display: contents; }
  .about-heading { align-self: end; }
  .about-role {
    grid-area: role;
    align-self: start;
    font-size: .9375rem;
    line-height: 1.45;
  }
  .about-bio {
    grid-area: bio;
    max-width: 49ch;
    margin-top: .65rem;
    font-size: 1rem;
    line-height: 1.55;
  }
  .about-links { grid-area: links; margin-top: .45rem; }
  .about-photo { --rim-width: 1.5px; }
  .about-label { margin-bottom: .5rem; font-size: .7rem; }
  .about-page h1 { font-size: clamp(1.8rem, 7.5vw, 2.5rem); letter-spacing: -.05em; line-height: 1.08; }
  .about-chapter { grid-template-columns: minmax(0, 1fr); gap: 1.2rem; }
}
</style>

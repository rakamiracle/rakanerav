<script setup lang="ts">
defineProps<{ active: boolean }>()

const branches = [
  { title: 'Pertanyaan', description: 'Cari hal yang perlu dipahami lebih dalam.', icon: 'group' },
  { title: 'Sudut pandang', description: 'Lihat topik dari perspektif yang berbeda.', icon: 'topic' },
  { title: 'Kemungkinan', description: 'Bayangkan berbagai ide yang bisa dicoba.', icon: 'ideas' },
]
</script>

<template>
  <div class="brainstorm-flow" :class="{ 'is-active': active }">
    <header class="flow-heading">
      <h3>Brainstorming</h3>
      <p>Dari satu topik, jelajahi berbagai arah sebelum memilih ide.</p>
    </header>

    <div class="flow-diagram">
      <div class="flow-node flow-start">
        <div class="flow-icon icon-topic" aria-hidden="true"></div>
        <div class="flow-copy">
          <h4>Topik utama</h4>
          <p>Tentukan tantangan atau hal yang ingin dibahas.</p>
        </div>
      </div>

      <ul class="flow-branches" aria-label="Tiga arah eksplorasi dari topik utama">
        <li v-for="branch in branches" :key="branch.title" class="flow-node branch-node">
          <div class="flow-icon" :class="`icon-${branch.icon}`" aria-hidden="true"></div>
          <div class="flow-copy">
            <h4>{{ branch.title }}</h4>
            <p>{{ branch.description }}</p>
          </div>
        </li>
      </ul>

      <div class="flow-node flow-end">
        <div class="flow-icon icon-next" aria-hidden="true"></div>
        <div class="flow-copy">
          <h4>Pilih ide</h4>
          <p>Gabungkan hasil eksplorasi dan tentukan ide untuk dikembangkan.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.brainstorm-flow {
  max-width: 74rem;
  margin: 0 auto;
  padding: clamp(.25rem, 1vw, .75rem) 0 clamp(.5rem, 1.5vw, 1.25rem);
}
.flow-heading { margin-bottom: clamp(1.5rem, 3vw, 2.5rem); }
.brainstorm-flow .flow-heading h3 {
  margin: 0;
  color: #eef4f2;
  font-size: clamp(1.35rem, 2vw, 1.75rem);
  font-weight: 570;
  letter-spacing: -.045em;
  line-height: 1.15;
}
.brainstorm-flow .flow-heading p {
  margin: .5rem 0 0;
  color: #a7b4bc;
  font-size: .9rem;
  line-height: 1.55;
}
.flow-diagram { --flow-line: #72928f; }
.flow-node {
  position: relative;
  min-width: 0;
  padding: clamp(1rem, 1.8vw, 1.4rem);
  border: 1px solid #344047;
  border-radius: 1.15rem;
  background: linear-gradient(155deg, #1a292b, #121c21 72%);
  box-shadow: inset 0 1px #ffffff0d, 0 .65rem 1.5rem #0002;
}
.flow-start, .flow-end {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: min(100%, 23rem);
  margin-inline: auto;
}
.flow-start::after, .flow-end::before {
  position: absolute;
  left: 50%;
  width: 1px;
  height: 2rem;
  background: var(--flow-line);
  content: '';
}
.flow-start::after { bottom: -2rem; }
.flow-end::before { top: -2rem; }
.flow-branches {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 2rem 0;
  padding: 1.25rem 0;
  list-style: none;
}
.flow-branches::before, .flow-branches::after {
  position: absolute;
  left: calc(16.6667% - .3333rem);
  right: calc(16.6667% - .3333rem);
  height: 1px;
  background: var(--flow-line);
  content: '';
}
.flow-branches::before { top: 0; }
.flow-branches::after { bottom: 0; }
.branch-node::before, .branch-node::after {
  position: absolute;
  left: 50%;
  width: 1px;
  height: 1.25rem;
  background: var(--flow-line);
  content: '';
}
.branch-node::before { top: -1.25rem; }
.branch-node::after { bottom: -1.25rem; }
.flow-icon {
  flex: none;
  width: 4.75rem;
  max-width: 100%;
  aspect-ratio: 1;
  margin: 0 auto 1rem;
  background-image: url('/images/brainstorm-icons.png');
  background-repeat: no-repeat;
  background-size: 400% auto;
}
.flow-start .flow-icon, .flow-end .flow-icon { margin: 0; }
.icon-topic { background-position: 0% 50%; }
.icon-ideas { background-position: 33.333% 50%; }
.icon-group { background-position: 66.667% 50%; }
.icon-next { background-position: 100% 50%; }
@media (prefers-reduced-motion: no-preference) {
  .brainstorm-flow.is-active .flow-icon { animation: icon-float 4.8s ease-in-out infinite; }
  .brainstorm-flow.is-active .branch-node:nth-child(1) .flow-icon { animation-delay: -.8s; }
  .brainstorm-flow.is-active .branch-node:nth-child(2) .flow-icon { animation-delay: -1.6s; }
  .brainstorm-flow.is-active .branch-node:nth-child(3) .flow-icon { animation-delay: -2.4s; }
  .brainstorm-flow.is-active .flow-end .flow-icon { animation-delay: -3.2s; }
}
@keyframes icon-float {
  0%, 100% { transform: translateY(0) rotate(0); }
  50% { transform: translateY(-4px) rotate(2deg); }
}
.flow-copy h4 {
  margin: 0;
  color: #e8f0ed;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -.025em;
  line-height: 1.3;
}
.brainstorm-flow .flow-copy p {
  margin: .5rem 0 0;
  color: #a9b7ba;
  font-size: .84rem;
  line-height: 1.55;
}
@media (max-width: 700px) {
  .flow-start, .flow-end { width: 100%; }
  .flow-start::after, .flow-end::before {
    width: calc(50% - .5rem);
    height: 2rem;
    background: transparent;
  }
  .flow-start::after {
    left: .5rem;
    border-top: 1px solid var(--flow-line);
    border-left: 1px solid var(--flow-line);
  }
  .flow-end::before {
    left: auto;
    right: .5rem;
    border-right: 1px solid var(--flow-line);
    border-bottom: 1px solid var(--flow-line);
  }
  .flow-branches {
    grid-template-columns: minmax(0, 1fr);
    gap: .8rem;
    padding: 0 1.4rem;
  }
  .flow-branches::before, .flow-branches::after {
    width: 1px;
    height: auto;
    right: auto;
  }
  .flow-branches::before { left: .5rem; top: -2rem; bottom: 0; }
  .flow-branches::after { left: auto; right: .5rem; top: 0; bottom: -2rem; }
  .branch-node { display: flex; align-items: center; gap: .9rem; padding: .95rem; }
  .branch-node .flow-icon { width: 4.25rem; margin: 0; }
  .branch-node::before, .branch-node::after {
    top: 50%;
    bottom: auto;
    width: .9rem;
    height: 1px;
  }
  .branch-node::before { left: -.9rem; }
  .branch-node::after { left: auto; right: -.9rem; }
}
</style>

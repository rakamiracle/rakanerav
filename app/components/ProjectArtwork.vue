<script setup lang="ts">
defineProps<{ kind: 'kiosana' | 'education' | 'chatbot-hadist' }>()
</script>

<template>
  <div class="artwork" :class="kind" aria-hidden="true">
    <span v-if="kind === 'kiosana'" class="monogram">K</span>
    <span v-else-if="kind === 'education'" class="book">
      <i class="leaf verso"></i>
      <i class="leaf recto"></i>
    </span>
    <span v-else class="conversation">
      <i class="question-bubble"></i>
      <i class="reply-bubble"></i>
    </span>
  </div>
</template>

<style scoped>
.artwork {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  container-type: size;
  pointer-events: none;
}
.kiosana {
  background:
    radial-gradient(ellipse at 23% 0%, #eead8860, transparent 68%),
    repeating-linear-gradient(108deg, transparent 0 3px, #511c1709 3px 4px),
    #a5523b;
}
.monogram {
  position: absolute;
  top: var(--artwork-center-y, 38%);
  left: 50%;
  display: grid;
  place-items: center;
  width: 1.16em;
  height: .96em;
  transform: translate(-50%, -50%);
  color: #ffdfbf;
  font: italic 400 min(70cqw, 75cqh) / 1 Georgia, "Times New Roman", serif;
  text-indent: -.09em;
  text-shadow: .009em .015em 0 #813e32;
}
.monogram::before {
  position: absolute;
  inset: 8% -1%;
  border: 1px solid #ffdbbb52;
  border-radius: 50%;
  transform: rotate(-32deg);
  content: "";
}
.education {
  background: radial-gradient(ellipse at 34% 10%, #9595c0 0%, #6f759b 55%, #414762 100%);
}
.book {
  position: absolute;
  top: var(--artwork-center-y, 36%);
  left: 50%;
  width: min(54cqw, 72cqh);
  aspect-ratio: 1.9;
  transform: translate(-50%, -50%) rotate(-12deg);
  filter: drop-shadow(-.3rem .6rem .5rem #26274345);
}
.leaf {
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
  box-shadow: 0 1px #8b8ca7, 0 3px #dedcec, 0 4px #999ab1, 0 6px #d4d2e1, 0 8px #4d516d;
}
.verso {
  right: 50%;
  transform: skewY(14deg);
  transform-origin: right;
  border-radius: 8% 45% 0 8% / 7% 15% 0 7%;
  background: linear-gradient(90deg, #e4dfed, #fcf8ff 55%, #c1bdd2);
}
.recto {
  left: 50%;
  transform: skewY(-18deg);
  transform-origin: left;
  border-radius: 45% 8% 8% 0 / 15% 7% 7% 0;
  background: linear-gradient(90deg, #c5bfd5, #f7f3fb 32%, #eeeaf5);
}
.leaf::after {
  position: absolute;
  inset: 22% 18% 26%;
  background: repeating-linear-gradient(to bottom, #84819870 0 1px, transparent 1px 24%);
  content: "";
}
.chatbot-hadist {
  background: radial-gradient(ellipse at 62% 0%, #699b92, #366764 59%, #233e43);
}
.conversation {
  position: absolute;
  top: var(--artwork-center-y, 34%);
  left: 53%;
  width: min(50cqw, 80cqh);
  aspect-ratio: 2;
  transform: translate(-50%, -50%) rotate(-6deg);
}
.conversation i {
  position: absolute;
  border: 1px solid #e3f1e367;
  box-shadow: 0 .35rem .8rem #122c322b;
}
.question-bubble {
  inset: 0 26% 36% 0;
  border-radius: 1rem 1rem 1rem .2rem;
  background: #a2c6b9;
}
.reply-bubble {
  inset: 37% 0 0 40%;
  border-radius: 1rem 1rem .2rem 1rem;
  background: #e2ead9;
}
.reply-bubble::after {
  position: absolute;
  inset: 0 25%;
  background: radial-gradient(circle, #416561 0 22%, transparent 26%) left center / 33.333% 50% repeat-x;
  content: "";
}
</style>

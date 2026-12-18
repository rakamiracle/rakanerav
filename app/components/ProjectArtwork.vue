<script setup lang="ts">
defineProps<{ kind: 'chatbot-hadist' }>()
</script>

<template>
  <div class="artwork" :class="kind" aria-hidden="true">
    <span class="conversation">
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

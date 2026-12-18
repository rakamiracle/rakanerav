<template>
  <div class="globerse-live-preview" aria-hidden="true">
    <iframe
      src="https://globerse.org/"
      title="Globerse website preview"
      loading="lazy"
      tabindex="-1"
      sandbox="allow-scripts allow-same-origin"
    />
  </div>
</template>

<style scoped>
.globerse-live-preview {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #142a30;
}
.globerse-live-preview iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 200%;
  height: 200%;
  border: 0;
  transform: scale(.5);
  transform-origin: top left;
  pointer-events: none;
}
</style>

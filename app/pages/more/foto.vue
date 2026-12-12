<script setup lang="ts">
useSeoMeta({
  title: 'Foto Raka — rakanerav',
  description: 'Koleksi foto pribadi Raka Sabri.',
})

// Keep the former public URL reachable on static hosts.
prerenderRoutes('/more')

const images = import.meta.glob<string>('../../assets/images/more/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true, import: 'default', query: '?url',
})
const photos = Object.entries(images).map(([file, src]) => {
  const name = file.split('/').pop()!.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
  const caption = name.charAt(0).toUpperCase() + name.slice(1)
  return { src, caption }
})
const viewer = useTemplateRef<HTMLDialogElement>('viewer')
const selectedPhoto = ref<(typeof photos)[number]>()

async function openPhoto(photo: (typeof photos)[number]) {
  selectedPhoto.value = photo
  await nextTick()
  viewer.value?.showModal()
}
</script>

<template>
  <MorePage title="Foto">
    <div class="album">
      <figure v-for="photo in photos" :key="photo.src">
        <button type="button" class="photo-button" aria-haspopup="dialog" aria-controls="album-viewer"
          :aria-label="`Perbesar foto: ${photo.caption}`" @click="openPhoto(photo)">
          <img :src="photo.src" alt="" loading="lazy" decoding="async">
        </button>
        <figcaption>{{ photo.caption }}</figcaption>
      </figure>
    </div>
    <dialog id="album-viewer" ref="viewer" aria-labelledby="album-caption"
      @click.self="viewer?.close()" @close="selectedPhoto = undefined">
      <button type="button" class="photo-close" autofocus aria-label="Tutup foto" @click="viewer?.close()">×</button>
      <figure v-if="selectedPhoto">
        <img :src="selectedPhoto.src" :alt="selectedPhoto.caption">
        <figcaption id="album-caption">{{ selectedPhoto.caption }}</figcaption>
      </figure>
    </dialog>
  </MorePage>
</template>

<style scoped>
.album { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr)); gap: 1.25rem; }
figure { margin: 0; }
.photo-button { display: block; width: 100%; padding: 0; border: 0; border-radius: .65rem; background: var(--line); overflow: hidden; cursor: zoom-in; }
.photo-button img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 75%; }
figcaption { margin-top: .6rem; line-height: 1.45; color: var(--muted); font-size: .82rem; }
button:focus-visible { outline: 2px solid var(--cyan); outline-offset: 3px; }
#album-viewer {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 4rem 1rem 1rem;
  border: 0;
  background: transparent;
  color: var(--text);
}
#album-viewer[open] { display: grid; place-items: center; }
#album-viewer::backdrop { background: #05090ff2; }
:global(html:has(#album-viewer[open])) { overflow: hidden; }
#album-viewer img { display: block; max-width: 100%; max-height: calc(100dvh - 8rem); margin: auto; object-fit: contain; }
#album-viewer figcaption { text-align: center; }
.photo-close { position: absolute; top: .75rem; right: 1rem; width: 2.75rem; height: 2.75rem; border: 1px solid var(--line); border-radius: 50%; background: var(--bg); color: var(--text); cursor: pointer; font-size: 1.45rem; }
</style>

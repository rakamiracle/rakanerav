import { onBeforeUnmount, type Ref } from 'vue'

type CardPositions = Map<HTMLElement, DOMRect>

export function useProjectCardMotion(gallery: Readonly<Ref<HTMLElement | null>>) {
  const animations = new Set<Animation>()
  let pending: CardPositions | undefined

  function cancel() {
    pending = undefined
    for (const animation of animations) animation.cancel()
    animations.clear()
  }

  function capture() {
    const row = gallery.value?.querySelector('.project-row')
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cancel()
      return
    }

    const positions: CardPositions = new Map()
    for (const card of row.querySelectorAll<HTMLElement>(':scope > [data-project-id]')) {
      positions.set(card, card.getBoundingClientRect())
    }
    // Read the painted positions before interrupting a previous move.
    cancel()
    pending = positions
    return positions
  }

  function settle(positions: CardPositions | undefined) {
    if (!positions || positions !== pending) return
    pending = undefined
    const row = gallery.value?.querySelector('.project-row')
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const moves = []
    for (const [card, before] of positions) {
      if (card.parentElement !== row) continue
      const after = card.getBoundingClientRect()
      const dx = before.left - after.left
      const dy = before.top - after.top
      if (!before.width || !after.width) continue
      if (Math.max(Math.abs(dx), Math.abs(dy), Math.abs(before.width - after.width)) < .5) continue
      moves.push({ card, dx, dy, scaleX: before.width / after.width })
    }

    for (const { card, dx, dy, scaleX } of moves) {
      const animation = card.animate([
        { translate: `${dx}px ${dy}px`, scale: `${scaleX} 1` },
        { translate: '0px 0px', scale: '1 1' },
      ], { duration: 260, easing: 'cubic-bezier(.2, .75, .25, 1)' })
      animations.add(animation)
      animation.onfinish = () => { animations.delete(animation) }
    }
  }

  onBeforeUnmount(cancel)
  return { capture, settle, cancel }
}

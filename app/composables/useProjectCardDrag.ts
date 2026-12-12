import { onBeforeUnmount, ref, shallowRef } from 'vue'
import type { GalleryProject } from '~/data/projects'

type ProjectId = GalleryProject['id']

export function useProjectCardDrag(onEnd: (source: ProjectId, target: ProjectId | null) => void, onLift: () => void) {
  const draggingId = ref<ProjectId | null>(null)
  const dragOffset = ref(0)
  const previewShift = shallowRef<Partial<Record<ProjectId, number>>>({})
  let stop: ((destination?: ProjectId | null) => void) | undefined
  let skipClickOn: HTMLElement | null = null

  function cancelDrag() {
    stop?.()
  }

  function suppressCardClick(event: MouseEvent) {
    const suppress = event.detail !== 0 && event.currentTarget === skipClickOn
    skipClickOn = null
    return suppress
  }

  function startDrag(event: PointerEvent, id: ProjectId) {
    if (!event.isPrimary || event.button !== 0 || stop) return
    const surface = event.currentTarget as HTMLButtonElement
    const row = surface.closest<HTMLElement>('.project-row')
    const source = surface.closest<HTMLElement>('[data-project-id]')
    if (!row || !source) return

    // A sticky or lifted card's painted edge may differ from its slot in the row.
    const grabOffset = event.clientX - source.getBoundingClientRect().left
    let edge = parseFloat(getComputedStyle(row).paddingLeft)
    const slots = Array.from(row.querySelectorAll<HTMLElement>(':scope > [data-project-id]'), card => {
      const style = getComputedStyle(card)
      const left = edge + parseFloat(style.marginLeft)
      const width = parseFloat(style.width)
      edge = left + width + parseFloat(style.marginRight)
      return { id: card.dataset.projectId as ProjectId, left, width }
    })
    const sourceSlot = slots.find(slot => slot.id === id)
    if (!sourceSlot) return
    const sourceIndex = slots.indexOf(sourceSlot)
    const overlap = slots.length > 1 ? slots[0]!.left + slots[0]!.width - slots[1]!.left : 0
    const advance = sourceSlot.width - overlap

    const isTouch = event.pointerType === 'touch'
    if (!isTouch) {
      event.preventDefault()
      surface.focus({ preventScroll: true })
    }
    const pointer = event.pointerId
    const startX = event.clientX
    const startY = event.clientY
    const initialScrollLeft = row.scrollLeft
    const contentWidth = row.scrollWidth
    const scrollLimit = contentWidth - row.clientWidth
    const events = new AbortController()
    const options = { signal: events.signal }
    let x = startX
    let previewIndex = sourceIndex
    let frame = 0
    let previousTime = 0
    let holdTimer: number | undefined
    let moved = false
    skipClickOn = null

    const updatePosition = () => {
      const pointerInRow = x - row.getBoundingClientRect().left - row.clientLeft + row.scrollLeft
      const left = Math.max(0, Math.min(contentWidth - sourceSlot.width, pointerInRow - grabOffset))
      dragOffset.value = left - sourceSlot.left
      // A card can be picked up anywhere. Choose its slot by travel from the
      // pickup point, so grabbing an overlapping corner cannot reverse a move.
      const slotLeft = sourceSlot.left + x - startX + row.scrollLeft - initialScrollLeft
      // A small buffer at each edge keeps the gap steady under a resting finger.
      const buffer = 5
      let index = previewIndex
      while (index + 1 < slots.length && slotLeft > (slots[index]!.left + slots[index + 1]!.left) / 2 + buffer) index++
      while (index > 0 && slotLeft < (slots[index - 1]!.left + slots[index]!.left) / 2 - buffer) index--
      if (index === previewIndex) return
      previewIndex = index
      const shifts: Partial<Record<ProjectId, number>> = {}
      // Hit-test the original slots, even while their cards slide out of the way.
      for (let i = Math.min(sourceIndex, index); i <= Math.max(sourceIndex, index); i++) {
        if (i !== sourceIndex) shifts[slots[i]!.id] = index > sourceIndex ? -advance : advance
      }
      previewShift.value = shifts
    }

    const scrollAtEdge = (now: number) => {
      frame = 0
      const bounds = row.getBoundingClientRect()
      const zone = Math.min(48, bounds.width / 5)
      const right = Math.max(0, x - (bounds.right - zone))
      const left = Math.max(0, bounds.left + zone - x)
      const speed = Math.max(-1, Math.min(1, (right - left) / zone))
      const elapsed = previousTime ? Math.min(now - previousTime, 32) : 16
      previousTime = now
      const next = Math.max(0, Math.min(scrollLimit, row.scrollLeft + elapsed * speed * .8))
      if (Math.abs(next - row.scrollLeft) < .5) return
      row.scrollTo({ left: next, behavior: 'instant' })
      updatePosition()
      frame = requestAnimationFrame(scrollAtEdge)
    }

    function move(moveEvent: PointerEvent) {
      if (moveEvent.pointerId !== pointer) return
      x = moveEvent.clientX
      if (!draggingId.value) {
        if (isTouch) {
          // A swipe before the hold belongs to the browser's rail or page scrolling.
          if (Math.hypot(x - startX, moveEvent.clientY - startY) > 8) {
            skipClickOn = surface
            cancelDrag()
          }
          return
        }
        if (Math.abs(x - startX) < 5) return
        onLift()
        draggingId.value = id
      }
      if (!moved && Math.abs(x - startX) < 3) return
      moved = true
      updatePosition()
      if (!frame && scrollLimit > 0) {
        previousTime = 0
        frame = requestAnimationFrame(scrollAtEdge)
      }
    }

    function release(upEvent: PointerEvent) {
      if (upEvent.pointerId !== pointer) return
      if (draggingId.value && moved) {
        x = upEvent.clientX
        updatePosition()
      }
      stop?.(moved ? slots[previewIndex]!.id : null)
    }

    function cancelPointer(cancelEvent: PointerEvent) {
      if (cancelEvent.pointerId === pointer) cancelDrag()
    }

    stop = (destination = null) => {
      const wasDragging = draggingId.value !== null
      if (wasDragging) skipClickOn = surface
      events.abort()
      clearTimeout(holdTimer)
      cancelAnimationFrame(frame)
      if (surface.hasPointerCapture(pointer)) surface.releasePointerCapture(pointer)
      draggingId.value = null
      dragOffset.value = 0
      previewShift.value = {}
      stop = undefined
      if (wasDragging) onEnd(id, destination)
    }
    surface.setPointerCapture(pointer)
    surface.addEventListener('pointermove', move, options)
    surface.addEventListener('pointerup', release, options)
    surface.addEventListener('pointercancel', cancelPointer, options)
    surface.addEventListener('lostpointercapture', cancelPointer, options)
    if (isTouch) {
      holdTimer = window.setTimeout(() => {
        onLift()
        draggingId.value = id
      }, 280)
      // Keep pinch/scroll native until a stationary touch has lifted this card.
      document.addEventListener('touchstart', touch => {
        if (touch.touches.length > 1) cancelDrag()
      }, { ...options, passive: true })
      surface.addEventListener('touchmove', touch => {
        if (draggingId.value && touch.touches.length === 1 && touch.cancelable) touch.preventDefault()
      }, { ...options, passive: false })
      surface.addEventListener('contextmenu', menu => menu.preventDefault(), options)
    }
    window.addEventListener('keydown', keyEvent => {
      if (keyEvent.key === 'Escape') cancelDrag()
    }, options)
    window.addEventListener('blur', cancelDrag, options)
    window.addEventListener('resize', cancelDrag, options)
  }

  onBeforeUnmount(cancelDrag)
  return { draggingId, dragOffset, previewShift, startDrag, suppressCardClick, cancelDrag }
}

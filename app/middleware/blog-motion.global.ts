export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.server || useNuxtApp().isHydrating || !from.matched.length) return

  const enteringBlog = to.name === 'blog'
  const leavingBlog = from.name === 'blog'
  if (enteringBlog === leavingBlog) return

  if (typeof document.startViewTransition === 'function') {
    to.meta.viewTransition = true
  } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    to.meta.blogFade = true
  }
})

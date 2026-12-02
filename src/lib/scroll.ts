/** Smooth-scroll a section so it sits in the vertical center of the viewport. */
export function scrollToSectionCenter(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
  history.pushState(null, '', `#${id}`)
}

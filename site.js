// The little "Copy" buttons on the guide pages (honorific signs, the note template). They are in the HTML as `hidden`, so a page read without
// JavaScript has no button that does nothing; this shows them and gives them their one job.
for (const button of document.querySelectorAll('button[data-copy]')) {
  button.hidden = false
  const label = button.textContent
  button.addEventListener('click', async () => {
    let said = 'Copied'
    try {
      await navigator.clipboard.writeText(button.dataset.copy)
    } catch {
      // no clipboard here (an old browser, an insecure address): select what is to be copied, and say so
      const target = button.closest('[data-copy-row]')?.querySelector('[data-copy-text]')
      if (!target) return
      const range = document.createRange()
      range.selectNodeContents(target)
      getSelection()?.removeAllRanges()
      getSelection()?.addRange(range)
      said = 'Selected'
    }
    button.textContent = said
    setTimeout(() => { button.textContent = label }, 1600)
  })
}

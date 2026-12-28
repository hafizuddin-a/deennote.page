// What has to happen before the app's code has arrived. A file of its own because the page's security policy allows no script written
// into the page.
//
// Light or dark as chosen in Settings, put on the page before anything is drawn, so that it never starts in the other one (the rest of the
// look is src/settings.ts).
// Not inside another site's page (src/framed.ts): nothing of the app, or of the note, is drawn there.
if (window.top !== window.self) document.documentElement.setAttribute('data-framed', '')

try {
  var theme = localStorage.getItem('hadith-inline:theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme)
} catch (e) {
  /* storage blocked: as the device has it */
}

// A first visit: the welcome's first page is on the page already (public/first.js). It shows the logo and, on a computer, a still beside the
// words: those come before the app's code. (The same two questions as in Welcome.tsx.)
try {
  if (window.top === window.self && localStorage.getItem('hadith-inline:welcome') === null && location.hostname !== 'hafizuddin-a.github.io') {
    document.documentElement.setAttribute('data-first', '')
    var pictures = ['logo.svg']
    if (matchMedia('(min-width: 900px) and (pointer: fine)').matches) pictures.push('welcome/desktop/quran-words.webp')
    pictures.forEach(function (address) {
      var link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = address
      document.head.appendChild(link)
    })
  }
} catch (e) {
  /* storage blocked: the welcome is not shown then either */
}

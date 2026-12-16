// What has to happen before the app's code has arrived. A file of its own because the page's security policy allows no script written
// into the page.
//
// Light or dark as chosen in Settings, put on the page before anything is drawn, so that it never starts in the other one (the rest of the
// look is src/settings.ts).
try {
  var theme = localStorage.getItem('hadith-inline:theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme)
} catch (e) {
  /* storage blocked: as the device has it */
}

// On a first visit the welcome (src/Welcome.tsx) comes up with the logo and, on a computer, a still beside it: both are asked for now, so
// that they are there when it is. (The same two questions as in Welcome.tsx: not seen yet, and a wide window with a mouse.)
try {
  if (localStorage.getItem('hadith-inline:welcome') === null) {
    var wanted = ['logo.svg']
    if (matchMedia('(min-width: 900px) and (pointer: fine)').matches) wanted.push('welcome/desktop/quran-words.webp')
    wanted.forEach(function (address) {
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

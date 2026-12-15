// Light or dark as chosen in Settings, put on the page before anything is drawn, so that it never starts in the other one. A file of
// its own because the page's security policy allows no script written into the page. The rest of the look is src/settings.ts.
try {
  var theme = localStorage.getItem('hadith-inline:theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme)
} catch (e) {
  /* storage blocked: as the device has it */
}

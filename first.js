// What is on the page before the app's code has arrived (it is most of a megabyte, and a slow phone needs seconds for it). Runs as the
// page is read, before anything is drawn. A file of its own because the page's security policy allows no script written into the page.
//
//  #first   a first visit: the welcome's first page, which the build has written into the page (vite.config.ts)
//  #draft   a blank note: a plain box to write in, with the words handed to the note when it comes (src/firstDraw.ts)
//  #before  a note with words: how it looked when it was last left, to read and to scroll (kept by src/firstDraw.ts)
//
// The app takes each away as it puts its own in the same place.
;(function () {
  var html = document.documentElement
  var root = document.getElementById('root')
  var first = document.getElementById('first')
  var welcome = html.hasAttribute('data-first')
  if (first && !welcome) first.remove()
  if (html.hasAttribute('data-framed')) return // (in another site's page: src/framed.ts)

  var note, before, draft
  try {
    if (location.hostname === 'hafizuddin-a.github.io') return // (the old address only says where the app went: src/moved.ts)
    note = localStorage.getItem('hadith-inline:doc') || localStorage.getItem('hadith-flow:doc') || ''
    before = JSON.parse(localStorage.getItem('hadith-inline:before') || 'null')
    if (localStorage.getItem('hadith-inline:read-only') !== null) note = note || 'locked'
  } catch (e) {
    return // storage blocked: the app says so itself
  }

  // The sizes chosen in Settings (as in src/settings.ts, which has them again)
  var scales = { small: '0.875', large: '1.25', xlarge: '1.5' }
  var text = localStorage.getItem('hadith-inline:text-size')
  var arabic = localStorage.getItem('hadith-inline:arabic-size')
  if (scales[text]) html.style.setProperty('--text-scale', scales[text])
  if (scales[arabic]) html.style.setProperty('--arabic-scale', scales[arabic])

  /** (The same sum as in src/firstDraw.ts.) */
  function sum(text) {
    var h = 5381
    for (var i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) | 0
    return text.length + ':' + h
  }
  function put(id) {
    var el = document.createElement('div')
    el.id = id
    root.parentNode.insertBefore(el, root)
    return el
  }

  // Nothing in it but an empty line
  if (!note || (note[0] === '{' && !/"type":"(?!doc"|paragraph")/.test(note))) {
    var page = put('draft')
    var box = (draft = document.createElement('textarea'))
    box.setAttribute('aria-label', 'Your note')
    box.placeholder = 'Start writing your notes...'
    box.dir = 'auto'
    page.appendChild(box)
    // Left, or put aside, before the note is here: what was written is saved as the note is, and is in it the next time. (Once the note is
    // here the box is gone, and this does nothing.)
    var keep = function () {
      if (!box.isConnected || (!box.value && !box.hasAttribute('data-kept'))) return
      try {
        // (another window may have written a note meanwhile: that one stays)
        if ((localStorage.getItem('hadith-inline:doc') || '') !== note) return
        var lines = box.value.split('\n').map(function (line) {
          return line ? { type: 'paragraph', content: [{ type: 'text', text: line }] } : { type: 'paragraph' }
        })
        note = JSON.stringify({ type: 'doc', content: lines })
        localStorage.setItem('hadith-inline:doc', note)
        box.setAttribute('data-kept', '')
      } catch (e) {
        /* no room, or blocked: the words are in the box still */
      }
    }
    addEventListener('pagehide', keep)
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') keep()
    })
  } else if (before && before.of === sum(note)) {
    if (before.shell) html.setAttribute('data-shell', '')
    var seen = put('before')
    seen.inert = true // (its buttons do nothing yet)
    seen.innerHTML = before.html
    // where it was being read (a window of another width has its lines elsewhere: the app sees to that)
    if (before.y && before.w === innerWidth) {
      var box = before.shell && seen.querySelector('[data-page]')
      if (box) box.scrollTop = before.y
      else scrollTo(0, before.y)
      html.setAttribute('data-placed', Math.round(box ? box.scrollTop : scrollY)) // (moved from there since: by a finger)
    }
  }

  // The welcome's buttons, pressed before the welcome that answers them is here
  if (first && welcome)
    first.addEventListener('click', function (e) {
      var button = e.target.closest('button')
      if (!button) return
      if (button.hasAttribute('data-first-tour')) return html.setAttribute('data-first', 'tour')
      try {
        localStorage.setItem('hadith-inline:welcome', 'seen')
      } catch (err) {
        /* blocked storage: it stays shut for this visit */
      }
      html.setAttribute('data-first', 'write')
      first.remove()
      // in the tap itself: an iPhone raises its keyboard for nothing later
      if (draft) draft.focus()
    })
})()

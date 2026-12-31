(function(){
"use strict";
const example = {"digest":"07c09e308667dfd8810d1012f979f8eada4f4d321e404b5be945f70484b1b0d5","size":2023337,"zip":"AlbumPorter-Same-Size.zip","files":[{"owner":"Mia","name":"IMG_0001.png","picture":"cat","file":"Mia/takeout-20251106T100000Z-001.zip","size":504725,"digest":"64b5d99d0692a4394848c1369764852959d773a5d0b9753ede338ee2a2ec36d7","start":3233},{"owner":"Mia","name":"IMG_0002.png","picture":"sunset","file":"Mia/takeout-20251106T100000Z-001.zip","size":504725,"digest":"b29020dfb328a741ddf3b353f15359b5d43dc6ddee8222020bcc3b8fb4cd9cd5","start":508030},{"owner":"Leo","name":"IMG_0001.png","picture":"fuji","file":"Leo/takeout-20251107T110000Z-001.zip","size":504725,"digest":"89221cfccaaaf893dbd578a8fb413e1da870b0ddec42a969e8a8163394a1ee25","start":1013291},{"owner":"Leo","name":"Sail.png","picture":"sunset","file":"Leo/takeout-20251107T110000Z-001.zip","size":504725,"digest":"b29020dfb328a741ddf3b353f15359b5d43dc6ddee8222020bcc3b8fb4cd9cd5","start":1518084}]};
// Apply only to the single, fixed, public demonstration ZIP. Do not accept user files.
async function replay(bytes, config) {
  const requireOK = (flag) => {
    if (!flag) throw new Error('Example mismatch')
  }
  const hex = async (data) =>
    Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), (v) =>
      v.toString(16).padStart(2, '0'),
    ).join('')
  requireOK(bytes instanceof Uint8Array && bytes.length === config.size && config.files.length === 4)
  requireOK((await hex(bytes)) === config.digest)
  const files = config.files,
    bodies = [],
    unsafe = [],
    kept = [],
    owners = [[], []],
    digests = []
  let end = 0
  for (const [i, f] of files.entries()) {
    requireOK(f.size === 504725 && f.start > end && f.start + f.size <= bytes.length)
    end = f.start + f.size
    const body = bytes.subarray(f.start, end),
      key = await hex(body)
    requireOK(key === f.digest)
    const collision = unsafe.find((j) => files[j].name === f.name && files[j].size === f.size)
    if (collision === undefined) unsafe.push(i)
    const previous = kept.find(
      (j) =>
        digests[j] === key && bodies[j].length === body.length && bodies[j].every((v, p) => v === body[p]),
    )
    if (previous === undefined) kept.push(i)
    bodies.push(body)
    digests.push(key)
    owners[f.owner === 'Mia' ? 0 : 1].push(previous ?? i)
  }
  const missing = kept.find((i) => !unsafe.includes(i)),
    extra = unsafe.find((i) => !kept.includes(i))
  requireOK(kept.length === 3 && unsafe.length === 3 && missing === 2 && extra === 3 && owners[1][1] === 1)
  return { kept, unsafe, owners, missing, extra, read: bodies.length }
}

// replay and example are generated at build time. No input, cookies or analytics.
const action = document.querySelector('#verify')
const statusMessage = document.querySelector('#status')
const textLabel = action.querySelector('span')
const available =
  location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost'
const enabled = available && window.crypto?.subtle && window.fetch && window.AbortController
if (!enabled) {
  document.querySelector('.cost').hidden = true
  document
    .querySelector('.action')
    .insertAdjacentText(
      'beforeend',
      document.documentElement.lang === 'en'
        ? 'Use the download below to try the exercise offline.'
        : '可下载下面的练习包离线核对。',
    )
} else {
  action.hidden = false
  let running = false
  const message = (key) => {
    statusMessage.dataset.state = key
    statusMessage.textContent = statusMessage.dataset[key] || ''
  }
  action.addEventListener('click', async () => {
    if (running || action.getAttribute('aria-disabled') === 'true') return
    running = true
    action.setAttribute('aria-disabled', 'true')
    action.setAttribute('aria-busy', 'true')
    textLabel.textContent = action.dataset.busy
    message('idle')
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 30000)
    const slow = setTimeout(() => message('slow'), 2000)
    try {
      const response = await fetch(example.zip, {
        cache: 'no-store',
        credentials: 'omit',
        mode: 'same-origin',
        redirect: 'error',
        signal: ctrl.signal,
      })
      if (!response.ok) throw new Error('Unavailable')
      const buffer = await response.arrayBuffer()
      const result = await replay(new Uint8Array(buffer), example)
      if (result.read !== 4) throw new Error('Incomplete')
      textLabel.textContent = action.dataset.ok
      message('success')
      action.classList.add('verified')
      for (const list of document.querySelectorAll('.photos')) {
        const order = list.closest('.ok') ? result.kept : result.unsafe
        list.dataset.order = order.join(',')
        for (const [i, entry] of order.entries()) list.children[i].dataset.source = example.files[entry].owner
      }
      for (const e of document.querySelectorAll('.entry code')) e.classList.add('matched')
    } catch {
      textLabel.textContent = action.dataset.again
      message('fail')
      action.removeAttribute('aria-disabled')
    } finally {
      clearTimeout(timer)
      clearTimeout(slow)
      action.removeAttribute('aria-busy')
      running = false
      if (matchMedia('(max-width:900px)').matches) {
        const btn = action.getBoundingClientRect()
        if (
          btn.bottom > 0 &&
          btn.top < innerHeight &&
          statusMessage.getBoundingClientRect().bottom > innerHeight
        )
          statusMessage.scrollIntoView({ block: 'nearest' })
      }
    }
  })
}

})();

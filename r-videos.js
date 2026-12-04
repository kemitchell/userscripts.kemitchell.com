// ==UserScript==
// @name         /r/videos Fader
// @namespace    http://tampermonkey.net/
// @version      1.5
// @description  fade out entries from disfavored sources
// @author       Kyle E. Mitchell
// @match        https://old.reddit.com/r/videos/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=reddit.com
// ==/UserScript==

(() => {
  const substrings = [
    'MS NOW',
    'CNN',
    '@SenatorSanders',
    '@msnow',
    'TMZ',
    '@CSPAN',
    'youtube.com/@CNN',
    '@DwarkeshPatel',
    '@NBCNews',
    'Jamelle Bouie',
    '@ForbesBreakingNews',
    'Fox News',
    '@NPR',
    '@ZeihanonGeopolitics'
  ].map(t => t.toLowerCase())
  for (const e of document.querySelectorAll('.thing .domain a[href]')) {
    if (substrings.some(s => e.innerText.toLowerCase().includes(s))) {
      e.closest('.thing').style.opacity = 0.3
    }
  }
})()

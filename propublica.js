// ==UserScript==
// @name         Streamline ProPublica
// @namespace    http://tampermonkey.net/
// @version      0.7
// @description  remove promo and other cruft
// @author       Kyle E. Mitchell
// @match        https://www.propublica.org/article/*
// ==/UserScript==

const selectors = [
  '.promo',
  '.promo-bar',
  '.most-read',
  '.site-header',
  '.opener figure',
  '.share-tools',
  '.article-footer',
  '.site-footer',
  '.wp-block-propublica-about-propublica',
  '.bb-image',
  '.bb-callout',
  '[class*=section-actions]',
  '[class*=promo-]'
]

for (const selector of selectors) {
  const elements = Array.from(document.querySelectorAll(selector))
  for (const element of elements) {
    element.remove()
  }
}

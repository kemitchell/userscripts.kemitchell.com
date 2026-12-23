// ==UserScript==
// @name         Streamline Oaklandside
// @namespace    http://tampermonkey.net/
// @version      0.14
// @description  remove cruft
// @author       Kyle E. Mitchell
// @match        https://oaklandside.org/20*/*
// ==/UserScript==

const selectors = [
  '.sharedaddy',
  '#colophon',
  '.highlight-menu-contain',
  'aside:has(.newspaper-popup)',
  '.scaip',
  '.social-nav-contain',
  '.author-avatar',
  '.widget-area',
  '[class*=ads-widget]',
  '[class*=relatedposts]'
]

for (const selector of selectors) {
  const elements = Array.from(document.querySelectorAll(selector))
  for (const element of elements) element.remove()
}

const main = document.querySelector('.main-content')
main.style.width = '100%'
main.style.color = 'black !important'

document.querySelectorAll('#masthead').style.position = 'inherit'

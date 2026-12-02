import { useEffect } from 'react'

const SITE_URL = 'https://brandonoliverforjudge.com'

const DEFAULTS = {
  title: 'Brandon Oliver for Elyria Municipal Court Judge | 2027',
  description:
    'Brandon G. Oliver is a 2027 candidate for Elyria Municipal Court Judge. Learn about his experience, judicial philosophy, and campaign events.',
}

function setMeta(selector, attr, value) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    const [key, val] = selector
      .replace(/[[\]"']/g, '')
      .split('=')
      .map(s => s.trim())
    tag.setAttribute(key, val)
    document.head.appendChild(tag)
  }
  tag.setAttribute(attr, value)
  return tag
}

/**
 * Sets per-route <title>, description, and canonical URL.
 * Without this, every route of the SPA serves the homepage metadata.
 */
export default function useSeo({ title, description, path } = {}) {
  useEffect(() => {
    const meta = {
      title: title ?? DEFAULTS.title,
      description: description ?? DEFAULTS.description,
    }
    const canonicalPath = path ?? window.location.pathname

    document.title = meta.title
    setMeta('[name="description"]', 'content', meta.description)
    setMeta('[property="og:title"]', 'content', meta.title)
    setMeta('[property="og:description"]', 'content', meta.description)
    setMeta('[property="og:url"]', 'content', SITE_URL + canonicalPath)
    setMeta('[name="twitter:title"]', 'content', meta.title)
    setMeta('[name="twitter:description"]', 'content', meta.description)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = SITE_URL + canonicalPath
  }, [title, description, path])
}

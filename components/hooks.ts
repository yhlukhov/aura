'use client'

import { useEffect } from 'react'
import { useAtom } from 'jotai'
import { useTranslation } from 'react-i18next'
import { locationAtom } from '@/lib/store'
import { isSiteLocale, type SiteLocale } from '@/lib/store/utils'

export function LocaleSync({ initialLocale }: { initialLocale: SiteLocale }) {
  const [location, setLocation] = useAtom(locationAtom)
  const { i18n } = useTranslation()

  useEffect(() => {
    if (location !== initialLocale) {
      setLocation(initialLocale)
    }
  }, [initialLocale, location, setLocation])

  useEffect(() => {
    const locale = isSiteLocale(location) ? location : initialLocale

    window.localStorage.setItem('location', locale)
    document.cookie = `aura-location=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === 'https:' ? '; Secure' : ''}`

    if (locale !== i18n.resolvedLanguage) {
      void i18n.changeLanguage(locale).catch((error: unknown) => {
        console.error('Failed to set the interface language.', error)
      })
    }
  }, [i18n, initialLocale, location])

  useEffect(() => {
    const updateDocumentLanguage = (language: string) => {
      document.documentElement.lang = language === 'ua' ? 'uk' : language
    }
    updateDocumentLanguage(i18n.resolvedLanguage ?? initialLocale)
    i18n.on('languageChanged', updateDocumentLanguage)

    return () => {
      i18n.off('languageChanged', updateDocumentLanguage)
    }
  }, [i18n, initialLocale])

  return null
}
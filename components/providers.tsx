'use client'

import { useState } from 'react'
import { Provider } from 'jotai'
import { I18nextProvider } from 'react-i18next'
import { createI18n } from '@/i18n'
import type { SiteLocale } from '@/lib/store/utils'

export function Providers({
  children,
  initialLocale,
}: {
  children: React.ReactNode
  initialLocale: SiteLocale
}) {
  const [i18n] = useState(() => createI18n(initialLocale))

  return (
    <Provider>
      <I18nextProvider i18n={i18n}>
        {children}
      </I18nextProvider>
    </Provider>
  )
}

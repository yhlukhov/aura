'use client'

import { useState } from 'react'
import { createStore, Provider } from 'jotai'
import { I18nextProvider } from 'react-i18next'
import { createI18n } from '@/i18n'
import { LocaleSync } from '@/components/hooks'
import { locationAtom } from '@/lib/store'
import type { SiteLocale } from '@/lib/store/utils'

export function Providers({
  children,
  initialLocale,
}: {
  children: React.ReactNode
  initialLocale: SiteLocale
}) {
  const [store] = useState(() => {
    const newStore = createStore()
    newStore.set(locationAtom, initialLocale)
    return newStore
  })
  const [i18n] = useState(() => createI18n(initialLocale))

  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <LocaleSync initialLocale={initialLocale} />
        {children}
      </I18nextProvider>
    </Provider>
  )
}

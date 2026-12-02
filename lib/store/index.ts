import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export const locationAtom = atom<'en' | 'ru' | 'ua'>('en')
export const languageAtom = atomWithStorage('language', '')
export const countryAtom = atomWithStorage('country', '')
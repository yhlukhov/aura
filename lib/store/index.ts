import { atomWithStorage } from 'jotai/utils'

export const languageAtom = atomWithStorage('language', '')
export const countryAtom = atomWithStorage('country', '')
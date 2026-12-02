export type SiteLocale = 'en' | 'ru' | 'ua'

export function isSiteLocale(value: string | null | undefined): value is SiteLocale {
  return value === 'en' || value === 'ru' || value === 'ua'
}

export function getLocationFromAcceptLanguage(
  acceptLanguage: string | null,
): SiteLocale | null {
  const languages = (acceptLanguage ?? '')
    .split(',')
    .map((preference, index) => {
      const [tag, ...parameters] = preference.trim().split(';')
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().toLowerCase().startsWith('q='),
      )
      const quality = qualityParameter
        ? Number(qualityParameter.trim().slice(2))
        : 1
      return {
        language: tag.toLowerCase().split(/[-_]/)[0],
        quality,
        index,
      }
    })
    .filter(
      ({ language, quality }) =>
        language && Number.isFinite(quality) && quality > 0 && quality <= 1,
    )
    .sort((a, b) => b.quality - a.quality || a.index - b.index)

  for (const { language } of languages) {
    if (language === 'en' || language === 'ru') return language
    if (language === 'uk' || language === 'ua') return 'ua'
  }

  return null
}

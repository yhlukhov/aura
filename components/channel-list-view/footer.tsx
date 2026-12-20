import stylex from '@stylexjs/stylex'
import { colors } from './tokens.stylex'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer {...stylex.props(styles.footer)}>
      <h3 {...stylex.props(styles.title)}>
        {t('footerTitle', 'Explore. Connect. Grow.')}
      </h3>
      <h4 {...stylex.props(styles.subtitle)}>
        {t(
          'footerDescription',
          'Aura is a curated space for spiritual discovery and meaningful connection. Find trusted channels, discover new perspectives, and support your personal growth.',
        )}
      </h4>
      <h5 {...stylex.props(styles.tagline)}>
        {t('footerContact', 'Have questions or ideas? Contact us at')}{' '}
        <Link
          href='mailto:aura.space.org@gmail.com'
          {...stylex.props(styles.emailLink)}
        >
          aura.space.org@gmail.com
        </Link>
      </h5>
    </footer>
  )
}

//* Styles *//
const styles = stylex.create({
  footer: {
    width: '100%',
    maxWidth: '760px',
    marginBlockStart: 'clamp(16px, 7vw, 32px)',
    marginInline: 'auto',
    paddingBlockStart: 'clamp(28px, 5vw, 44px)',
    paddingBlockEnd: 'clamp(12px, 3vw, 24px)',
    borderBlockStartWidth: '1px',
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: 'rgba(137, 91, 45, 0.24)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    margin: 0,
    fontSize: 'clamp(24px, 3.2vw, 34px)',
    fontFamily: 'var(--font-spiritual-italic), serif',
    fontStyle: 'italic',
    fontWeight: 500,
    lineHeight: 1.12,
    color: colors.goldDeep,
  },
  subtitle: {
    maxWidth: '680px',
    marginBlockStart: '16px',
    marginInline: 0,
    marginBlockEnd: 0,
    fontSize: 'clamp(14px, 1.7vw, 18px)',
    fontFamily: 'var(--font-spiritual-classic), serif',
    fontWeight: 400,
    lineHeight: 1.7,
    color: colors.ink,
    opacity: 0.78,
  },
  tagline: {
    marginBlockStart: '22px',
    marginInline: 0,
    marginBlockEnd: 0,
    fontSize: 'clamp(12px, 1.35vw, 15px)',
    fontFamily: 'var(--font-spiritual-classic), serif',
    fontWeight: 500,
    letterSpacing: '0.04em',
    lineHeight: 1.6,
    color: colors.ink,
  },
  emailLink: {
    color: colors.goldDeep,
    fontWeight: 600,
    textDecorationLine: 'underline',
    textDecorationThickness: '1px',
    textUnderlineOffset: '3px',
    transitionDuration: '160ms',
    transitionProperty: 'color, text-decoration-color',
    ':hover': {
      color: colors.warmBronze,
    },
    ':focus-visible': {
      borderRadius: '2px',
      outlineWidth: '2px',
      outlineStyle: 'solid',
      outlineColor: colors.goldDeep,
      outlineOffset: '4px',
    },
  },
})

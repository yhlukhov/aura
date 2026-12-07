'use client'

import * as stylex from '@stylexjs/stylex'
import { CircleArrowUpIcon } from '@animateicons/react/lucide'
import { colors } from '@/components/channel-list-view/tokens.stylex'

export function ArrowUpIcon() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <button
      type='button'
      aria-label='Scroll to top'
      onClick={scrollToTop}
      {...stylex.props(styles.button)}
    >
      <CircleArrowUpIcon
        size={32}
        isAnimated={true}
        duration={1}
        color='#f59e0b'
      />
    </button>
  )
}

const styles = stylex.create({
  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '44px',
    height: '44px',
    marginBlockStart: 'clamp(16px, 7vw, 32px)',
    marginInline: 'auto',
    padding: 0,
    borderWidth: 0,
    borderRadius: '50%',
    backgroundColor: 'transparent',
    color: colors.mutedPlum,
    cursor: 'pointer',
    ':focus-visible': {
      outlineWidth: '2px',
      outlineStyle: 'solid',
      outlineColor: '#f59e0b',
      outlineOffset: '3px',
    },
  },
})

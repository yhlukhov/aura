'use client'

import * as stylex from '@stylexjs/stylex'
import { LoaderIcon as AnimatedLoaderIcon } from '@animateicons/react/lucide'
import { colors } from '@/components/channel-list-view/tokens.stylex'

export function LoaderIcon() {
  return (
    <div role='status' aria-live='polite' {...stylex.props(styles.status)}>
      <AnimatedLoaderIcon size={32} isAnimated={true} duration={1} color='#f59e0b' />
    </div>
  )
}

const styles = stylex.create({
  status: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBlock: '14px 0',
    color: colors.mutedPlum,
  },
})
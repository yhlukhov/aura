'use client'

import * as stylex from '@stylexjs/stylex'
import { useTranslation } from 'react-i18next'
import { colors } from '@/components/channel-list-view/tokens.stylex'

export function ErrorContainer({
  errorKey,
  onRetry,
}: {
  errorKey: string
  onRetry: () => void
}) {
  const { t } = useTranslation()

  return (
    <div {...stylex.props(styles.container)}>
      <p role='alert' {...stylex.props(styles.error)}>
        {t(errorKey, 'Unable to load channels. Please try again.')}
      </p>
      <button type='button' onClick={onRetry} {...stylex.props(styles.retry)}>
        {t('retry', 'Retry')}
      </button>
    </div>
  )
}

const styles = stylex.create({
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    marginBlock: '14px 0',
  },
  error: {
    margin: 0,
    color: colors.darkPink,
    fontSize: '14px',
    textAlign: 'center',
  },
  retry: {
    border: '1px solid',
    borderColor: colors.warmBronze,
    borderRadius: '6px',
    padding: '4px 10px',
    color: colors.darkPink,
    backgroundColor: 'transparent',
    font: 'inherit',
    cursor: 'pointer',
  },
})
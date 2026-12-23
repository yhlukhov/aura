'use client'

import * as stylex from '@stylexjs/stylex'
import {
  HeartHandshakeIcon,
  HeartIcon as LikeIcon,
} from '@animateicons/react/lucide'
import { colors } from '@/components/channel-list-view/tokens.stylex'
import { toggleChannelLikeAction } from '@/actions/channelLikeActions'
import { useEffect, useRef, useState, useTransition } from 'react'
import { useTranslation } from 'react-i18next'

const VISITOR_ID_KEY = 'aura:like-visitor-id'
const likedChannelKey = (channelId: number) => `aura:liked-channel:${channelId}`
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function getOrCreateVisitorId() {
  const savedVisitorId = localStorage.getItem(VISITOR_ID_KEY)
  if (savedVisitorId && UUID_PATTERN.test(savedVisitorId)) {
    return savedVisitorId
  }

  const visitorId = crypto.randomUUID()
  localStorage.setItem(VISITOR_ID_KEY, visitorId)
  return visitorId
}

export function HeartIcon({
  channelId,
  initialLikes,
}: {
  channelId: number
  initialLikes: number
}) {
  const { t } = useTranslation()
  const [likes, setLikes] = useState(initialLikes)
  const [hasLiked, setHasLiked] = useState(false)
  const [likeStateReady, setLikeStateReady] = useState(false)
  const [storageUnavailable, setStorageUnavailable] = useState(false)
  const [errorKey, setErrorKey] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const isSubmitting = useRef(false)

  useEffect(() => {
    const key = likedChannelKey(channelId)
    setLikeStateReady(false)
    setStorageUnavailable(false)
    setErrorKey(null)
    try {
      setHasLiked(localStorage.getItem(key) === 'true')
      setLikeStateReady(true)
    } catch (error) {
      console.error('Failed to read the channel like state from local storage', error)
      setStorageUnavailable(true)
      setErrorKey('likeStorageUnavailable')
      setLikeStateReady(true)
    }

    const syncLikeState = (event: StorageEvent) => {
      if (event.key === key || event.key === null) {
        setHasLiked(event.newValue === 'true')
      }
    }

    window.addEventListener('storage', syncLikeState)
    return () => window.removeEventListener('storage', syncLikeState)
  }, [channelId])

  const likeChannel = () => {
    if (isSubmitting.current || storageUnavailable) {
      return
    }

    isSubmitting.current = true
    setErrorKey(null)
    startTransition(async () => {
      try {
        const key = likedChannelKey(channelId)
        let visitorId: string
        try {
          visitorId = getOrCreateVisitorId()
        } catch (error) {
          console.error('Failed to access local storage for channel likes', error)
          setStorageUnavailable(true)
          setErrorKey('likeStorageUnavailable')
          return
        }

        const result = await toggleChannelLikeAction(channelId, visitorId)
        setLikes(result.likes)
        setHasLiked(result.isLiked)
        try {
          localStorage.setItem(key, String(result.isLiked))
        } catch (error) {
          console.error('Failed to save the channel like state to local storage', error)
          setStorageUnavailable(true)
          setErrorKey('likeStorageUnavailable')
        }
      } catch (error) {
        console.error('Failed to update channel like', error)
        setErrorKey('likeActionFailed')
      } finally {
        isSubmitting.current = false
      }
    })
  }

  return (
    <>
      <button
        type='button'
        aria-label={
          hasLiked
            ? t('unlikeChannelWithCount', 'Unlike channel, {{likes}} likes', {
                likes,
              })
            : t('likeChannelWithCount', 'Like channel, {{likes}} likes', {
                likes,
              })
        }
        disabled={!likeStateReady || isPending || storageUnavailable}
        onClick={likeChannel}
        {...stylex.props(styles.button)}
      >
        {hasLiked ? (
          <HeartHandshakeIcon
            size={22}
            isAnimated={true}
            duration={1}
            color='#f59e0b'
          />
        ) : (
          <LikeIcon size={22} isAnimated={true} duration={1} color='#f59e0b' />
        )}
        <span>{t('like', 'Like')}</span>
        <span {...stylex.props(styles.heartEmoji)}>💕</span>
        <span aria-hidden='true' {...stylex.props(styles.count)}>
          {likes}
        </span>
      </button>
      {errorKey && (
        <span role='alert'>
          {errorKey === 'likeStorageUnavailable'
            ? t('likeStorageUnavailable', 'Enable browser storage to like a channel.')
            : t('likeActionFailed', 'Could not save your like. Please try again.')}
        </span>
      )}
    </>
  )
}

const styles = stylex.create({
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    minHeight: '40px',
    paddingInline: '10px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(180, 83, 9, 0.3)',
    borderRadius: '999px',
    backgroundColor: 'transparent',
    color: colors.mutedPlum,
    font: 'inherit',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transform: {
      default: 'scale(1)',
      '@media (hover: hover) and (pointer: fine)': {
        ':hover': 'scale(1.05)',
      },
      '@media (prefers-reduced-motion: reduce)': 'none',
    },
    transitionProperty: 'background-color, border-color, color, transform',
    transitionDuration: '160ms',
    ':hover': {
      backgroundColor: colors.goldLight,
      color: colors.darkPink,
    },
    ':disabled': {
      cursor: 'default',
      opacity: 0.65,
    },
    ':focus-visible': {
      outlineWidth: '2px',
      outlineStyle: 'solid',
      outlineColor: '#f59e0b',
      outlineOffset: '3px',
    },
  },
  count: {
    color: colors.warmBronze,
    fontVariantNumeric: 'tabular-nums',
  },
  heartEmoji: {
    opacity: 0.8,
  },
})

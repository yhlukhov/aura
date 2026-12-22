'use client'

import Image from 'next/image'
import Link from 'next/link'
import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'
import type { Channel, Link as ChannelLink } from '@/db/schema'
import { colors } from '@/components/channel-list-view/tokens.stylex'
import { channelActionButton } from './channel-action-button.stylex'
import { ChannelLinkItem } from './channel-link-item'
import { useTranslation } from 'react-i18next'
import { HeartIcon } from '@/components/common/heart-icon'

type ChannelProfileData = Pick<
  Channel,
  | 'id'
  | 'name'
  | 'url'
  | 'author'
  | 'atAddress'
  | 'country'
  | 'description'
  | 'imageUrl'
  | 'topImageUrl'
  | 'price'
  | 'likes'
> & { links: ChannelLink[] }

export function ChannelProfile({
  channel,
  videoCount,
  editHref,
}: {
  channel: ChannelProfileData
  videoCount: number
  editHref?: string
}) {
  const { t } = useTranslation()
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const [isExpandable, setIsExpandable] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const description = descriptionRef.current
    if (description) {
      setIsExpandable(description.scrollHeight > 300)
    }
  }, [channel.description])

  return (
    <header {...stylex.props(styles.profile)}>
      <Link href={channel.url} target='_blank' rel='noopener noreferrer'>
        <div {...stylex.props(styles.cover)}>
          <Image
            src={channel.topImageUrl}
            alt={t('nameCover', '{{name}} cover', { name: channel.name })}
            fill
            priority
            sizes='(max-width: 700px) 100vw, 1400px'
            loading='eager'
            fetchPriority='high'
            unoptimized
            {...stylex.props(styles.coverImage)}
          />
        </div>
      </Link>

      <div {...stylex.props(styles.identity)}>
        <Link
          href={channel.url}
          target='_blank'
          rel='noopener noreferrer'
          {...stylex.props(styles.avatarLink)}
        >
          <div {...stylex.props(styles.avatar)}>
            <Image
              src={channel.imageUrl}
              alt={t('nameProfile', '{{name}} profile', { name: channel.name })}
              fill
              sizes='(max-width: 700px) 104px, 164px'
              loading='eager'
              fetchPriority='high'
              unoptimized
              {...stylex.props(styles.avatarImage)}
            />
          </div>
        </Link>

        <div {...stylex.props(styles.details)}>
          <div {...stylex.props(styles.nameRow)}>
            <Link href={channel.url} target='_blank' rel='noopener noreferrer'>
              <h1 {...stylex.props(styles.name)}>{channel.name}</h1>
            </Link>
            {editHref && (
              <Link
                href={editHref}
                {...stylex.props(channelActionButton.root, styles.editLink)}
              >
                {t('edit', 'Edit')}
              </Link>
            )}
          </div>
          <Link
            href={channel.url}
            target='_blank'
            rel='noopener noreferrer'
            {...stylex.props(styles.address)}
          >
            {channel.atAddress}
          </Link>
          <span {...stylex.props(styles.meta)}> · {channel.country}</span>
          <span {...stylex.props(styles.meta)}> · {channel.author}</span>

          <div {...stylex.props(styles.descriptionArea)}>
            <p
              ref={descriptionRef}
              id={`channel-description-${channel.id}`}
              {...stylex.props(
                styles.description,
                !isExpanded && styles.descriptionCollapsed,
              )}
            >
              {channel.description}
            </p>
            {isExpandable && !isExpanded && (
              <span
                aria-hidden='true'
                {...stylex.props(styles.descriptionFade)}
              />
            )}
          </div>
          {isExpandable && (
            <button
              type='button'
              aria-expanded={isExpanded}
              aria-controls={`channel-description-${channel.id}`}
              onClick={() => setIsExpanded((expanded) => !expanded)}
              data-channel-description-toggle
              {...stylex.props(styles.expandButton)}
            >
              {isExpanded
                ? t('showLess', 'Show less')
                : t('showMore', '… Show more')}
            </button>
          )}

          {channelPriceMarkers(channel.price, t)}

          <nav
            aria-label={t('nameLinks', '{{name}} links', {
              name: channel.name,
            })}
            {...stylex.props(styles.links)}
          >
            <div {...stylex.props(styles.linkItems)}>
              {channel.links.length > 0 ? (
                channel.links.map((link) => (
                  <ChannelLinkItem key={link.id} link={link} />
                ))
              ) : (
                <p {...stylex.props(styles.noLinks)}>
                  {t('noLinksAddedYet', 'No links added yet.')}
                </p>
              )}
              <HeartIcon
                channelId={channel.id}
                initialLikes={channel.likes}
              />
            </div>
            {editHref && (
              <Link
                href={`/admin/channel/${channel.id}/add-link`}
                {...stylex.props(channelActionButton.root)}
              >
                {t('addLink', 'Add link')}
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

function channelPriceMarkers(
  price: ('free' | 'membership' | 'donation')[] | null,
  translate: (key: string, fallback: string) => string,
) {
  {
    return (
      price &&
      price.length > 0 && (
        <ul
          aria-label={translate('pricingOptions', 'Pricing options')}
          {...stylex.props(styles.prices)}
        >
          {price.map((price, index) => (
            <li key={`${price}-${index}`} {...stylex.props(styles.price)}>
              <span
                aria-hidden='true'
                {...stylex.props(
                  styles.priceMarker,
                  price === 'free' && styles.freeMarker,
                  price === 'membership' && styles.membershipMarker,
                  price === 'donation' && styles.donationMarker,
                )}
              />
              {translate(price, price)}
            </li>
          ))}
        </ul>
      )
    )
  }
}

const styles = stylex.create({
  profile: {
    display: 'block',
  },
  cover: {
    position: 'relative',
    width: '100%',
    height: 'clamp(112px, 19vw, 230px)',
    overflow: 'hidden',
    borderRadius: '24px',
    backgroundColor: colors.greenLight,
    boxShadow:
      '0 24px 52px -16px rgba(11, 61, 92, 0.44), 0 10px 24px -8px rgba(73, 52, 95, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.72), inset 0 -4px 10px rgba(11, 61, 92, 0.22)',
  },
  coverImage: {
    objectFit: 'cover',
    objectPosition: 'center 44%',
    transitionProperty: 'transform',
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-out',
    '@media (hover: hover) and (pointer: fine)': {
      ':hover': {
        transform: 'translateY(-3px) scale(1.05)',
      },
    },
    '@media (prefers-reduced-motion: reduce)': {
      transitionDuration: '0ms',
      transform: 'none',
    },
  },
  identity: {
    display: 'grid',
    gridTemplateColumns: '164px minmax(0, 1fr)',
    alignItems: 'start',
    columnGap: '28px',
    paddingBlock: '28px 30px',
    '@media (max-width: 700px)': {
      gridTemplateColumns: '104px minmax(0, 1fr)',
      columnGap: '18px',
      paddingBlock: '22px 24px',
    },
    '@media (max-width: 460px)': {
      gridTemplateColumns: '1fr',
      justifyItems: 'center',
      rowGap: '16px',
      marginBlockStart: '-55px',
      paddingBlockStart: '0',
      opacity: 0.95,
    },
  },
  avatar: {
    position: 'relative',
    width: '164px',
    height: '164px',
    overflow: 'hidden',
    borderRadius: '50%',
    border: '3px solid #fbbf24',
    backgroundColor: colors.greenLight,
    boxShadow:
      '0 20px 36px -10px rgba(11, 61, 92, 0.5), 0 8px 18px -6px rgba(73, 52, 95, 0.36), 0 0 0 4px rgba(255, 255, 255, 0.75), inset 0 2px 5px rgba(255, 255, 255, 0.72), inset 0 -4px 8px rgba(11, 61, 92, 0.28)',
    '@media (max-width: 700px)': {
      width: '104px',
      height: '104px',
    },
  },
  avatarLink: {
    display: 'block',
    borderRadius: '50%',
  },
  avatarImage: {
    objectFit: 'cover',
    transitionProperty: 'transform',
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-out',
    '@media (hover: hover) and (pointer: fine)': {
      ':hover': {
        transform: 'translateY(-3px) scale(1.05)',
      },
    },
    '@media (prefers-reduced-motion: reduce)': {
      transitionDuration: '0ms',
      transform: 'none',
    },
  },
  details: {
    minWidth: 0,
    paddingBlockStart: '2px',
    '@media (max-width: 460px)': {
      width: '100%',
    },
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  editLink: {
    marginInlineStart: 'auto',
  },
  name: {
    margin: 0,
    color: colors.darkPink,
    fontSize: 'clamp(28px, 4vw, 42px)',
    fontWeight: 700,
    lineHeight: 1.12,
    letterSpacing: '-0.035em',
    overflowWrap: 'anywhere',
    transformOrigin: 'left center',
    backgroundImage: 'linear-gradient(currentColor, currentColor)',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: '50% 100%',
    backgroundSize: '0% 2px',
    transitionProperty: 'transform, background-size',
    transitionDuration: '300ms',
    transitionTimingFunction: 'ease-out',
    '@media (hover: hover) and (pointer: fine)': {
      ':hover': {
        transform: 'scale(1.05)',
        backgroundSize: '100% 2px',
      },
    },
    '@media (prefers-reduced-motion: reduce)': {
      transitionDuration: '0ms',
      transform: 'none',
    },
  },
  address: {
    display: 'inline-block',
    marginBlockStart: '7px',
    color: colors.skyDeep,
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
    transitionProperty: 'color',
    transitionDuration: '160ms',
    ':hover': {
      color: colors.warmBronze,
    },
    ':focus-visible': {
      outline: '2px solid #fbbf24',
      outlineOffset: '3px',
      borderRadius: '2px',
    },
  },
  meta: {
    color: colors.mutedPlum,
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
  },
  descriptionArea: {
    position: 'relative',
    marginBlockStart: '13px',
  },
  description: {
    margin: 0,
    color: colors.mutedPlum,
    fontSize: '15px',
    lineHeight: 1.7,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
  },
  descriptionCollapsed: {
    maxHeight: '300px',
    overflow: 'hidden',
  },
  descriptionFade: {
    position: 'absolute',
    insetInline: 0,
    bottom: 0,
    height: '42px',
    backgroundImage: 'linear-gradient(transparent, #f8fcff)',
    pointerEvents: 'none',
  },
  expandButton: {
    display: 'block',
    marginBlockStart: '4px',
    padding: '2px 0',
    border: 'none',
    backgroundColor: 'transparent',
    color: colors.goldDeep,
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 700,
    cursor: 'pointer',
    ':hover': {
      color: colors.warmBronze,
    },
    ':focus-visible': {
      outline: '2px solid #fbbf24',
      outlineOffset: '3px',
      borderRadius: '2px',
    },
  },
  links: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
    marginBlockStart: '17px',
  },
  linkItems: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '9px',
    minWidth: 0,
  },
  noLinks: {
    margin: 0,
    color: colors.mutedPlum,
    fontSize: '13px',
  },
  prices: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBlockStart: 'auto',
    paddingBlockStart: '12px',
    listStyle: 'none',
    color: colors.mutedPlum,
    fontFamily: 'Arial, Helvetica, sans-serif',
    fontSize: '11px',
    fontWeight: 600,
  },
  price: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    whiteSpace: 'nowrap',
    color: colors.mutedPlumLight,
    textTransform: 'capitalize',
  },
  priceMarker: {
    width: '10px',
    height: '10px',
    flexShrink: 0,
    borderWidth: '2px',
    borderStyle: 'solid',
    paddingBottom: '2px',
    backgroundColor: colors.white,
    borderRadius: '50%',
  },
  freeMarker: {
    borderColor: colors.green,
  },
  membershipMarker: {
    borderColor: colors.sky,
  },
  donationMarker: {
    borderColor: colors.gold,
  },
})

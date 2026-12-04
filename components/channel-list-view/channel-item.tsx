import Image from 'next/image'
import stylex from '@stylexjs/stylex'
import { Channel } from '@/db/schema'
import { colors } from './tokens.stylex'
import Link from 'next/link'

export function ChannelItem({ channel }: { channel: Channel }) {
  return (
    <article {...stylex.props(styles.card, stylex.defaultMarker())}>
      <div
        aria-hidden='true'
        {...stylex.props(styles.stackLayer, styles.stackFar)}
      />
      <div
        aria-hidden='true'
        {...stylex.props(styles.stackLayer, styles.stackNear)}
      />
      <div {...stylex.props(styles.imageWrapper)}>
        <Link href={`/channel/${channel.id}`}>
          <Image
            src={channel.imageUrl}
            alt=''
            width={185}
            height={185}
            {...stylex.props(styles.image)}
          />
        </Link>
      </div>
      <div {...stylex.props(styles.body)}>
        <Link href={`/channel/${channel.id}`}>
          <h3 {...stylex.props(styles.name)}>{channel.name}</h3>
        </Link>
        <Link href={channel.url} target='_blank'>
          <h4 {...stylex.props(styles.author)}>{channel.atAddress}</h4>
        </Link>
        <Link href={`/channel/${channel.id}`}>
          <div {...stylex.props(styles.description)}>{channel.description}</div>
        </Link>
      </div>
    </article>
  )
}

//* Styles *//
const styles = stylex.create({
  card: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    maxWidth: '360px',
    minWidth: 0,
    flex: '0 1 360px',
    minHeight: '350px',
    marginTop: '14px',
    borderRadius: '28px',
    backgroundImage:
      'linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(250, 245, 239, 0.98))',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(207, 182, 142, 0.5)',
      '@media (hover: hover) and (pointer: fine)': {
        ':hover': 'rgba(218, 179, 104, 0.7)',
      },
    },
    position: 'relative',
    zIndex: {
      default: 0,
      '@media (hover: hover) and (pointer: fine)': {
        ':hover': 2,
      },
    },
    transform: {
      default: 'scale(1)',
      '@media (hover: hover) and (pointer: fine)': {
        ':hover': 'translateY(-5px) scale(1.035)',
      },
      '@media (prefers-reduced-motion: reduce)': 'none',
    },
    boxShadow: {
      default:
        '0 18px 34px -18px rgba(46, 34, 62, 0.48), 0 7px 14px -9px rgba(73, 52, 95, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.95), inset 0 -2px 0 rgba(137, 91, 45, 0.08)',
      '@media (hover: hover) and (pointer: fine)': {
        ':hover':
          '0 28px 54px -18px rgba(46, 34, 62, 0.56), 0 12px 22px -10px rgba(73, 52, 95, 0.34), 0 0 28px rgba(251, 191, 36, 0.26), inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 -2px 0 rgba(137, 91, 45, 0.1)',
      },
    },
    transitionProperty: 'transform, box-shadow, border-color',
    transitionDuration: {
      default: '400ms',
      '@media (prefers-reduced-motion: reduce)': '0ms',
    },
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  stackLayer: {
    position: 'absolute',
    height: '32px',
    borderRadius: '22px 22px 0 0',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(207, 182, 142, 0.5)',
    pointerEvents: 'none',
    boxShadow:
      '0 -3px 9px rgba(73, 52, 95, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
  },
  stackNear: {
    top: '-7px',
    insetInline: '12px',
    zIndex: -1,
    backgroundImage: 'linear-gradient(180deg, #fffaf1, #eadfce)',
    opacity: 0.9,
  },
  stackFar: {
    top: '-13px',
    insetInline: '24px',
    zIndex: -2,
    backgroundImage: 'linear-gradient(180deg, #f8f2f7, #d9cbd9)',
    opacity: 0.8,
  },
  imageWrapper: {
    position: 'relative',
    overflow: 'visible',
    borderRadius: '23px 23px 0 0',
    width: '100%',
    height: '180px',
    flexShrink: 0,
    zIndex: 1,
    backgroundImage: "url('/channel-bg.jpg')",
  },
  image: {
    objectFit: 'contain',
    transform: {
      default: 'translateY(8px) scale(1)',
      '@media (hover: hover) and (pointer: fine)': {
        ':hover': 'translateY(10px) scale(1.02)',
      },
    },
    transitionProperty: 'transform',
    transitionDuration: {
      default: '250ms',
      '@media (prefers-reduced-motion: reduce)': '0ms',
    },
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    marginLeft: '90px',
    borderRadius: '20px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
    outline: '1px solid rgba(233, 182, 55, 0.65)',
  },
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '18px 20px 22px',
    flexGrow: 1,
  },
  name: {
    fontFamily: 'var(--font-spiritual-display), Georgia, serif',
    fontSize: '26px',
    fontWeight: 600,
    lineHeight: 1.2,
    color: colors.darkPink,
    overflowWrap: 'anywhere',
  },
  author: {
    fontFamily: 'var(--font-spiritual-italic), Georgia, serif',
    fontSize: '15px',
    fontStyle: 'italic',
    fontWeight: 500,
    textDecoration: 'underline',
    lineHeight: 1.5,
    color: colors.warmBronze,
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    transform: {
      default: 'scale(1)',
      '@media (hover: hover) and (pointer: fine)': {
        ':hover': 'scale(1.05)',
      },
      '@media (prefers-reduced-motion: reduce)': 'none',
    },
    transformOrigin: 'left center',
    transitionProperty: 'transform',
    transitionDuration: {
      default: '250ms',
      '@media (prefers-reduced-motion: reduce)': '0ms',
    },
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  description: {
    fontFamily: 'var(--font-spiritual-classic), Georgia, serif',
    fontSize: '15px',
    fontWeight: 400,
    lineHeight: 1.65,
    color: colors.mutedPlum,
    overflowWrap: 'anywhere',
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
})

'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import * as stylex from '@stylexjs/stylex'
import { colors } from './tokens.stylex'
import { updateChannelAction } from '@/actions/adminChannelActions'
import type { Channel } from '@/db/schema'
import { breadcrumb } from './breadcrumb.stylex'
import { countries } from './utils'
import { useTranslation } from 'react-i18next'

const prices = ['free', 'membership', 'donation'] as const

export function EditChannelForm({ channel }: { channel: Channel }) {
  const { t } = useTranslation()
  const [error, formAction, isPending] = useActionState(
    updateChannelAction,
    null,
  )

  const createdAtValue = channel.createdAt.toISOString().slice(0, 10)

  return (
    <main {...stylex.props(styles.page)}>
      <header {...stylex.props(styles.header)}>
        <p {...stylex.props(styles.eyebrow)}>
          <Link href='/' {...stylex.props(breadcrumb.link)}>
            {t('aura3', 'AURA')}
          </Link>
          {' · '}
          <Link href='/admin' {...stylex.props(breadcrumb.link)}>
            {t('admin2', 'ADMIN')}
          </Link>
          {' · '}
          <Link
            href={`/admin/channel/${channel.id}`}
            {...stylex.props(breadcrumb.link, breadcrumb.channel)}
          >
            {channel.name}
          </Link>
        </p>
        <h1 {...stylex.props(styles.title)}>{t('editChannel', 'Edit channel')}</h1>
        <p {...stylex.props(styles.intro)}>
          {t('updateTheDetailsForName', 'Update the details for {{name}}.', { name: channel.name })}
        </p>
      </header>

      <form action={formAction} {...stylex.props(styles.form)}>
        <input type='hidden' name='channelId' value={channel.id} />

        {error && (
          <div role='alert' {...stylex.props(styles.error)}>
            {t(error, error)}
          </div>
        )}

        <div {...stylex.props(styles.fields)}>
          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('channelName', 'Channel name')}</span>
            <input
              data-create-channel-input
              name='name'
              type='text'
              maxLength={255}
              autoComplete='organization'
              defaultValue={channel.name}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('author', 'Author')}</span>
            <input
              data-create-channel-input
              name='author'
              type='text'
              maxLength={255}
              autoComplete='name'
              defaultValue={channel.author}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('channelUrl', 'Channel URL')}</span>
            <input
              data-create-channel-input
              name='url'
              type='url'
              placeholder='https://'
              maxLength={255}
              defaultValue={channel.url}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('channelAddress', 'Channel address')}</span>
            <input
              data-create-channel-input
              name='atAddress'
              type='text'
              maxLength={255}
              placeholder={t('channel', '@channel')}
              defaultValue={channel.atAddress}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('cardImageUrl', 'Card image URL')}</span>
            <input
              data-create-channel-input
              name='imageUrl'
              type='text'
              placeholder='https://… or /images/channel.jpg'
              defaultValue={channel.imageUrl}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('topImageUrl', 'Top image URL')}</span>
            <input
              data-create-channel-input
              name='topImageUrl'
              type='text'
              placeholder='https://… or /images/cover.jpg'
              defaultValue={channel.topImageUrl}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('country', 'Country')}</span>
            <select
              data-create-channel-input
              name='country'
              defaultValue={channel.country}
              required
              {...stylex.props(styles.input, styles.select)}
            >
              {countries.map((country) => (
                <option key=                {t(country, country)} value={country}>
                  {t(country, country)}
                </option>
              ))}
            </select>
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('language', 'Language')}</span>
            <select
              data-create-channel-input
              name='language'
              defaultValue={channel.language}
              required
              {...stylex.props(styles.input, styles.select)}
            >
              <option value='silent'>{t('silentNoSpokenLanguage', 'Silent / no spoken language')}</option>
              <option value='english'>{t('english', 'English')}</option>
              <option value='russian'>{t('russian', 'Russian')}</option>
              <option value='ukrainian'>{t('ukrainian', 'Ukrainian')}</option>
            </select>
          </label>

          <label {...stylex.props(styles.field)}>
            <span {...stylex.props(styles.label)}>{t('channelCreationDate', 'Channel creation date')}</span>
            <input
              data-create-channel-input
              name='createdAt'
              type='date'
              defaultValue={createdAtValue}
              required
              {...stylex.props(styles.input)}
            />
          </label>

          <fieldset
            data-create-channel-pricing
            {...stylex.props(styles.fieldset)}
          >
            <legend {...stylex.props(styles.label)}>{t('pricingOptions', 'Pricing options')}</legend>
            <div {...stylex.props(styles.prices)}>
              {prices.map((price) => (
                <label key={price} {...stylex.props(styles.checkOption)}>
                  <input
                    type='checkbox'
                    name='price'
                    value={price}
                    defaultChecked={channel.price?.includes(price) ?? false}
                  />
                  <span>{t(price, price.charAt(0).toUpperCase() + price.slice(1))}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label {...stylex.props(styles.field, styles.fullWidth)}>
            <span {...stylex.props(styles.label)}>{t('description', 'Description')}</span>
            <textarea
              data-create-channel-input
              name='description'
              rows={5}
              defaultValue={channel.description}
              required
              {...stylex.props(styles.input, styles.textarea)}
            />
          </label>
        </div>

        <div {...stylex.props(styles.actions)}>
          <Link
            href={`/admin/channel/${channel.id}`}
            {...stylex.props(styles.cancel)}
          >
            {t('cancel', 'Cancel')}
          </Link>
          <button
            type='submit'
            disabled={isPending}
            {...stylex.props(styles.submit)}
          >
            {isPending ? t('saving', 'Saving…') : t('saveChanges', 'Save changes')}
          </button>
        </div>
      </form>
    </main>
  )
}

const styles = stylex.create({
  page: {
    minHeight: '100vh',
    boxSizing: 'border-box',
    paddingBlock: 'clamp(16px, 6vw, 32px)',
    paddingInline: 'clamp(16px, 5vw, 32px)',
    backgroundImage:
      'linear-gradient(180deg, rgba(224, 247, 255, 0.62), rgba(255, 247, 204, 0.54))',
    color: colors.ink,
  },
  header: {
    width: 'min(100%, 760px)',
    marginInline: 'auto',
    marginBlockEnd: '28px',
    textAlign: 'center',
  },
  eyebrow: {
    marginBlockEnd: '8px',
    color: colors.warmBronze,
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.16em',
  },
  title: {
    color: colors.darkPink,
    marginTop: '20px',
    fontFamily: 'var(--font-spiritual-display), Georgia, serif',
    fontSize: 'clamp(32px, 6vw, 52px)',
    fontWeight: 600,
    lineHeight: 1.1,
  },
  intro: {
    marginBlockStart: '10px',
    color: colors.mutedPlum,
    fontFamily: 'var(--font-spiritual-classic), Georgia, serif',
    fontSize: '16px',
    lineHeight: 1.5,
  },
  form: {
    width: 'min(100%, 760px)',
    marginInline: 'auto',
    padding: 'clamp(18px, 4vw, 36px)',
    border: '1px solid rgba(207, 182, 142, 0.58)',
    borderRadius: '24px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0 20px 60px -36px rgba(73, 52, 95, 0.48)',
    backdropFilter: 'blur(10px)',
  },
  fields: {
    display: 'grid',
    gridTemplateColumns: {
      default: 'repeat(2, minmax(0, 1fr))',
      '@media (max-width: 600px)': 'minmax(0, 1fr)',
    },
    gap: '18px',
  },
  field: {
    display: 'grid',
    gap: '7px',
    minWidth: 0,
  },
  fullWidth: {
    gridColumn: '1 / -1',
  },
  label: {
    color: colors.darkPink,
    fontFamily: 'var(--font-spiritual-classic), Georgia, serif',
    fontSize: '14px',
    fontWeight: 600,
  },
  input: {
    width: '100%',
    minHeight: '44px',
    boxSizing: 'border-box',
    paddingBlock: '10px',
    paddingInline: '12px',
    borderRadius: '10px',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    color: colors.ink,
    font: 'inherit',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 160ms ease, box-shadow 160ms ease',
    ':focus': {
      borderColor: colors.darkPink,
      boxShadow: '0 0 0 3px rgba(129, 71, 110, 0.12)',
    },
    '::placeholder': {
      color: 'rgba(94, 82, 101, 0.62)',
    },
  },
  select: {
    cursor: 'pointer',
  },
  textarea: {
    minHeight: '132px',
    resize: 'vertical',
    lineHeight: 1.55,
  },
  fieldset: {
    display: 'grid',
    gap: '8px',
    minWidth: 0,
    padding: 0,
    border: '1px solid rgba(129, 71, 110, 0.24)',
    borderRadius: '10px',
  },
  prices: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px 16px',
    minHeight: '36px',
    paddingBlock: '6px',
    paddingInline: '12px',
  },
  checkOption: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    color: colors.mutedPlum,
    fontFamily: 'var(--font-spiritual-classic), Georgia, serif',
    fontSize: '14px',
    cursor: 'pointer',
    accentColor: colors.darkPink,
  },
  error: {
    marginBlockEnd: '20px',
    padding: '12px 14px',
    border: '1px solid rgba(180, 35, 24, 0.24)',
    borderRadius: '12px',
    backgroundColor: '#fff1f0',
    color: '#b42318',
    fontSize: '14px',
    lineHeight: 1.5,
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px 20px',
    marginBlockStart: '24px',
  },
  cancel: {
    paddingBlock: '10px',
    color: colors.darkPink,
    fontFamily: 'var(--font-spiritual-classic), Georgia, serif',
    fontWeight: 600,
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
    ':focus-visible': {
      outline: '3px solid',
      outlineColor: colors.gold,
      outlineOffset: '3px',
    },
  },
  submit: {
    minHeight: '44px',
    paddingBlock: '10px',
    paddingInline: '20px',
    border: '1px solid',
    borderColor: colors.darkPink,
    borderRadius: '999px',
    backgroundColor: colors.darkPink,
    color: colors.white,
    font: 'inherit',
    fontWeight: 600,
    cursor: 'pointer',
    transition:
      'background-color 160ms ease, color 160ms ease, opacity 160ms ease',
    ':hover': {
      backgroundColor: colors.white,
      color: colors.darkPink,
    },
    ':focus-visible': {
      outline: '3px solid',
      outlineColor: colors.gold,
      outlineOffset: '3px',
    },
    ':disabled': {
      opacity: 0.65,
      cursor: 'wait',
    },
  },
})

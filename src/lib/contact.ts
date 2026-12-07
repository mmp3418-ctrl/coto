import type { ContactChannel, ContactSettings, Lang } from '@/types'

function asChannels(value?: string | ContactChannel[] | null): ContactChannel[] {
  try {
    if (!value) return []
    if (Array.isArray(value)) {
      return value.filter((v) => v && typeof v === 'object' && (v.number || v.intl))
    }
    if (typeof value === 'object') {
      const maybe = value as ContactChannel
      return maybe.number || maybe.intl ? [maybe] : []
    }
    return String(value)
      .split(/[,|/؛;\n]+/)
      .map((v) => v.trim())
      .filter(Boolean)
      .map((number) => ({ number }))
  } catch {
    return []
  }
}

export function getOrderWhatsApp(settings?: ContactSettings | null): string {
  const raw =
    settings?.order_whatsapp_number ||
    settings?.whatsapp_number ||
    asChannels(settings?.whatsapp_numbers)[0]?.intl ||
    asChannels(settings?.whatsapp_numbers)[0]?.number ||
    ''
  return normalizePhone(raw)
}

export function getWhatsAppChannels(settings?: ContactSettings | null): ContactChannel[] {
  const list = asChannels(settings?.whatsapp_numbers)
  if (list.length) return list
  const single = settings?.order_whatsapp_number || settings?.whatsapp_number
  if (!single) return []
  return [
    {
      intl: normalizePhone(single),
      number: settings?.order_whatsapp_display || single,
    },
  ]
}

export function getPhoneChannels(settings?: ContactSettings | null): ContactChannel[] {
  const list = asChannels(settings?.phone_numbers)
  if (list.length) return list
  return settings?.phone_number ? [{ number: String(settings.phone_number) }] : []
}

export function channelLabel(channel: ContactChannel, lang: Lang): string {
  if (lang === 'ar') return channel.label_ar || channel.label_en || channel.number || ''
  return channel.label_en || channel.label_ar || channel.number || ''
}

export function channelDisplay(channel: ContactChannel): string {
  return channel.number || channel.intl || ''
}

export function channelDial(channel: ContactChannel): string {
  return normalizePhone(channel.intl || channel.number || '')
}

export function getAddress(settings: ContactSettings | null | undefined, lang: Lang): string {
  if (!settings) return ''
  if (lang === 'ar') {
    return (
      settings.address_ar ||
      settings.factory_address_ar ||
      settings.factory_address ||
      settings.address_en ||
      ''
    )
  }
  return (
    settings.address_en ||
    settings.factory_address_en ||
    settings.factory_address ||
    settings.address_ar ||
    ''
  )
}

export function getWorkingHours(
  settings: ContactSettings | null | undefined,
  lang: Lang,
): string {
  if (!settings) return ''
  if (lang === 'ar') {
    return settings.working_hours_ar || settings.working_hours || settings.working_hours_en || ''
  }
  return settings.working_hours_en || settings.working_hours || settings.working_hours_ar || ''
}

export function getFacebook(settings?: ContactSettings | null): string {
  return settings?.facebook_url || settings?.facebook_link || ''
}

export function getMapUrl(settings?: ContactSettings | null): string {
  return settings?.map_url || settings?.map_link || ''
}

export function normalizePhone(phone: string): string {
  return String(phone || '').replace(/[^\d+]/g, '')
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = normalizePhone(phone).replace(/^\+/, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

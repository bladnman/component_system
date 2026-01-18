export const APP_NAME = 'Design System Dashboard'

export const COMPONENT_CATEGORIES = {
  forms: 'Forms',
  feedback: 'Feedback',
  navigation: 'Navigation',
  layout: 'Layout',
  'data-display': 'Data Display',
} as const

export type ComponentCategory = keyof typeof COMPONENT_CATEGORIES

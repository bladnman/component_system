import type { HTMLAttributes, ImgHTMLAttributes } from 'react'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: AvatarSize
}

export interface AvatarImageProps extends ImgHTMLAttributes<HTMLImageElement> {}

export interface AvatarFallbackProps extends HTMLAttributes<HTMLSpanElement> {}

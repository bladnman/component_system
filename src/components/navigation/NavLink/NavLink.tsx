import { forwardRef } from 'react'
import type { NavLinkProps } from './NavLink.types'
import { useNavLink } from './useNavLink'

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink(
  { href, isActive = false, icon, className, children, ...props },
  ref
) {
  const { navLinkClasses } = useNavLink({ isActive, className })

  return (
    <a ref={ref} href={href} className={navLinkClasses} aria-current={isActive ? 'page' : undefined} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </a>
  )
})

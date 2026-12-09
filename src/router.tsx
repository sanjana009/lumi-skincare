import { createContext, useContext, useEffect, useState } from 'react'
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'

const Navigation = createContext<(path: string) => void>(() => undefined)
const CurrentPath = createContext('/')
export function BrowserRouter({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(location.pathname)
  useEffect(() => { const update = () => setPath(location.pathname); addEventListener('popstate', update); return () => removeEventListener('popstate', update) }, [])
  const navigate = (next: string) => {
    const destination = new URL(next, location.href)
    history.pushState({}, '', destination)
    setPath(destination.pathname)
    if (destination.hash) {
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector(destination.hash)?.scrollIntoView({ behavior })))
    } else {
      scrollTo(0, 0)
    }
  }
  return <CurrentPath.Provider value={path}><Navigation.Provider value={navigate}>{children}</Navigation.Provider></CurrentPath.Provider>
}
type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }
export function Link({ to, children, onClick, ...props }: LinkProps) {
  const navigate = useContext(Navigation)
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }
  return <a href={to} {...props} onClick={handleClick}>{children}</a>
}
export const NavLink = Link
type RouteProps = { path: string; element: ReactNode }
export function Route(_props: RouteProps) { return null }
export function Routes({ children }: { children: ReactNode }) {
  const path = useContext(CurrentPath)
  const routes = (Array.isArray(children) ? children : [children]) as Array<{ props: RouteProps }>
  const match = routes.find(({ props }) => props.path === path || (props.path.includes(':') && path.startsWith(props.path.split('/:')[0] + '/')) || props.path === '*')
  return <>{match?.props.element}</>
}

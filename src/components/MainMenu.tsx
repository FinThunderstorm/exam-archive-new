'use client'

import { type ReactNode, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const MainMenu = ({
  children,
  className
}: {
  children: ReactNode
  className: string
}) => {
  const menu = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the trigger
  useEffect(() => menu.current?.hidePopover(), [pathname])

  return (
    <div className={`group ${className}`} data-test-id="menu">
      <button
        type="button"
        popoverTarget="main-menu"
        className="rounded-full p-2 hover:bg-white/20 active:bg-white/50"
        title={'Open menu'}
        aria-label={'Open menu'}
      >
        <Bars3Icon className="h-10 w-10 stroke-gray-800 group-has-[:popover-open]:hidden" />
        <XMarkIcon className="hidden h-10 w-10 stroke-gray-800 group-has-[:popover-open]:block" />
      </button>
      <div
        ref={menu}
        id="main-menu"
        popover="auto"
        className="absolute inset-auto top-20 right-4 m-0 w-64 bg-white p-5 shadow-lg ring-3 ring-gray-800 ring-inset backdrop:bg-black/30"
      >
        {children}
      </div>
    </div>
  )
}

export default MainMenu

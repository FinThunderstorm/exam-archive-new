'use client'
import type React from 'react'

import { useRouter } from 'next/navigation'
import { XCircleIcon } from '@heroicons/react/24/outline'

const Modal = ({
  children,
  title
}: {
  children: React.ReactNode
  title: string
}) => {
  const router = useRouter()

  return (
    <div
      className="fixed top-0 right-0 bottom-0 left-0 z-10 h-screen w-screen overflow-x-hidden overflow-y-auto bg-black/40"
      data-test-id="modal"
    >
      <div className="pointer-events-none relative mx-auto mt-36 w-full">
        <div
          role="dialog"
          aria-label={title}
          className="pointer-events-auto z-20 flex w-full flex-col bg-white bg-clip-padding"
        >
          <div className="flex shrink-0 items-center justify-between px-20 py-5">
            <h2 className="font-serif text-4xl font-extrabold text-gray-800">
              {title}
            </h2>
            <button type="button" onClick={() => router.back()}>
              <XCircleIcon className="h-8 w-8 shrink-0" />
              <p className="sr-only">Close</p>
            </button>
          </div>
          <article className="px-20 py-5">{children}</article>
        </div>
      </div>
    </div>
  )
}

export default Modal

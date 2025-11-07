import Link from 'next/link'
import type { PropsWithChildren } from 'react'


interface ButtonProps {
    url: string
}

export const IconButton = ({ url, children }: PropsWithChildren & ButtonProps) => {
  return (
        <Link
          href={url}
          className="w-12 h-12 aspect-square"
        >
          <div className="bg-white flex justify-center items-center rounded-full aspect-square">
              {children}
          </div>
        </Link>
  )
}

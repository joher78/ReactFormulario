import React, { type ReactNode } from 'react'

type Props = {
    children: ReactNode
}

function WidzarBody({children}: Props) {
  return (
    <div>{children}</div>
  )
}

export default WidzarBody
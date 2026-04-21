import { memo } from 'react'

function Input({ className = '', ...props }) {
  return <input className={`premium-input ${className}`} {...props} />
}

export default memo(Input)
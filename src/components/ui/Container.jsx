import { memo } from 'react'

function Container({ children, className = '' }) {
  return <div className={`page-shell ${className}`}>{children}</div>
}

export default memo(Container)

import { memo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../ui/Button'

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <div className="mt-12 flex items-center justify-center gap-3">
      <Button
        variant="secondary"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-4 py-2"
      >
        <ChevronLeft size={16} />
      </Button>
      <div className="rounded-full border border-zinc-200 bg-white/70 px-5 py-2 text-sm font-semibold text-zinc-700">
        {currentPage} / {totalPages}
      </div>
      <Button
        variant="secondary"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-4 py-2"
      >
        <ChevronRight size={16} />
      </Button>
    </div>
  )
}

export default memo(Pagination)

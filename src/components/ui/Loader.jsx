export default function Loader({ label = 'Loading content' }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
      <div className="flex gap-2">
        <span className="h-3 w-3 animate-bounce rounded-full bg-zinc-950 [animation-delay:-0.3s] dark:bg-zinc-100" />
        <span className="h-3 w-3 animate-bounce rounded-full bg-zinc-700 [animation-delay:-0.15s] dark:bg-zinc-300" />
        <span className="h-3 w-3 animate-bounce rounded-full bg-[#b58a48]" />
      </div>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white text-sm text-slate-600">
      <p className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
        © {new Date().getFullYear()}/{new Date().getDay()} Categorías waos
      </p>
    </footer>
  )
}

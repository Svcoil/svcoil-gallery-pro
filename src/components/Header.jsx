import brandLogo from '../assets/logo-encadernadora.svg'

export function Header({ selectedCount }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-zinc-800/90 bg-black/55 backdrop-blur-xl">
      <div className="border-b border-zinc-800/80">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between px-4 text-[11px] uppercase tracking-[0.18em] text-zinc-400 sm:px-8">
          <span>Encadernadora Premium</span>
          <span>Atendimento via WhatsApp</span>
        </div>
      </div>

      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-300/35 bg-amber-300/10 p-1">
            <img src={brandLogo} alt="Logo Encadernadora" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">Profox Style</p>
            <p className="text-sm font-medium text-zinc-100">Galeria de Encadernação</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.16em] text-zinc-300 lg:flex">
          <a href="#home" className="transition-colors hover:text-amber-300">Home</a>
          <a href="#menu" className="transition-colors hover:text-amber-300">Produtos</a>
          <a href="#galeria" className="transition-colors hover:text-amber-300">Galeria</a>
          <a href="#suporte" className="transition-colors hover:text-amber-300">Suporte</a>
        </nav>

        <div className="rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm text-zinc-100 shadow-[0_0_18px_rgba(251,191,36,0.18)]">
          Fotos Selecionadas: <strong className="text-amber-300">{selectedCount}</strong>
        </div>
      </div>
    </header>
  )
}

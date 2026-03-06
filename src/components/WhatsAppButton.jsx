export function WhatsAppButton({ selectedCount, onSendSelection }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-700/80 bg-black/70 p-4 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-0 sm:px-4">
        <p className="text-sm text-zinc-300">{selectedCount} foto(s) pronta(s) para encadernação</p>
        <button
          type="button"
          onClick={onSendSelection}
          disabled={selectedCount === 0}
          className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all duration-300 hover:bg-amber-200 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
        >
          Enviar Seleção para Encadernação
        </button>
      </div>
    </div>
  )
}

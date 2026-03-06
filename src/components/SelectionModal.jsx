export function SelectionModal({ activePhoto, onClose }) {
  if (!activePhoto) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={onClose}>
      <div className="relative w-full max-w-6xl animate-fade-in rounded-xl border border-zinc-700/80 bg-zinc-900/80 p-2 backdrop-blur">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full border border-zinc-500/60 bg-black/45 px-3 py-1 text-sm text-white"
        >
          Fechar
        </button>
        <img
          src={activePhoto.hdUrl}
          alt={activePhoto.title}
          className="max-h-[84vh] w-full rounded-lg object-contain"
          onClick={(event) => event.stopPropagation()}
        />
        <div className="px-2 pb-2 pt-3 text-xs text-zinc-300">ID do arquivo: {activePhoto.id}</div>
      </div>
    </div>
  )
}

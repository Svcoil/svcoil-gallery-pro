export function ImageCard({ photo, index, isSelected, onOpenLightbox, onToggleFavorite }) {
  return (
    <article
      className="mb-4 break-inside-avoid animate-fade-in"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(photo)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpenLightbox(photo)
          }
        }}
        className={`group relative cursor-pointer overflow-hidden rounded-xl border text-left transition-all duration-300 ${
          isSelected
            ? 'border-amber-300/60 shadow-[0_0_24px_rgba(251,191,36,0.22)]'
            : 'border-zinc-800 hover:border-zinc-600'
        }`}
        aria-pressed={isSelected}
      >
        <span className="absolute left-3 top-3 z-20">
          <button
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              onToggleFavorite(photo.id)
            }}
            type="button"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
              isSelected
                ? 'border-amber-300 bg-amber-300 text-zinc-950 shadow-[0_0_18px_rgba(251,191,36,0.75)]'
                : 'border-white/40 bg-black/35 text-zinc-200 hover:border-amber-300/70'
            }`}
            aria-label={isSelected ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M12 21.35 10.55 20C5.4 15.24 2 12.09 2 8.25 2 5.31 4.31 3 7.25 3c1.66 0 3.25.78 4.25 2 1-1.22 2.59-2 4.25-2C18.69 3 21 5.31 21 8.25c0 3.84-3.4 6.99-8.55 11.76L12 21.35z" />
            </svg>
          </button>
        </span>

        <img
          src={photo.thumbnailUrl}
          alt={photo.title}
          className={`${photo.heightClass} w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]`}
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/5" />

        <div className="absolute bottom-0 w-full p-4">
          <p className="text-sm font-medium text-zinc-100">{photo.title}</p>
          <p className={`mt-1 text-xs ${isSelected ? 'text-amber-300' : 'text-zinc-300'}`}>
            {isSelected ? 'Selecionada para encadernação' : 'Clique para visualizar'}
          </p>
        </div>
      </div>
    </article>
  )
}

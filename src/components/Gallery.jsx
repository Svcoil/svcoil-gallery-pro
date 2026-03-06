import { ImageCard } from './ImageCard'

export function Gallery({ photos, selectedPhotos, onOpenLightbox, onToggleFavorite }) {
  if (photos.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/35 p-10 text-center text-zinc-400">
        Nenhuma foto carregada ainda. Use o botão "Selecionar Fotos" para começar.
      </div>
    )
  }

  return (
    <div id="galeria" className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [column-gap:1rem]">
      {photos.map((photo, index) => (
        <ImageCard
          key={photo.id}
          photo={photo}
          index={index}
          isSelected={selectedPhotos.has(photo.id)}
          onOpenLightbox={onOpenLightbox}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

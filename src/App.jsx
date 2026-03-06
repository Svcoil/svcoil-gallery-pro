import { useEffect, useMemo, useState } from 'react'
import { Footer, Gallery, Header, SelectionModal, UploadPanel, WhatsAppButton } from './components'
import { useDriveUpload } from './hooks'
import { getGalleryPhotos } from './services/photos'
import { getGoogleDriveDirectViewUrl, getGoogleDriveHdViewUrl } from './utils/googleDrive'

const WHATSAPP_NUMBER = '5511999999999'
const PHOTO_HEIGHTS = ['h-56', 'h-72', 'h-80', 'h-64', 'h-96']

export function App() {
  const [photos, setPhotos] = useState([])
  const [selectedPhotos, setSelectedPhotos] = useState(() => new Set())
  const [activePhoto, setActivePhoto] = useState(null)
  const { isUploading, uploadFeedback, uploadFiles } = useDriveUpload()

  useEffect(() => {
    let isMounted = true

    const loadPhotos = async () => {
      const response = await getGalleryPhotos()

      if (!isMounted) {
        return
      }

      setPhotos(
        response.map((photo) => ({
          ...photo,
          source: 'drive',
        })),
      )
    }

    loadPhotos()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === 'Escape') {
        setActivePhoto(null)
      }
    }

    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [])

  const photosWithUrl = useMemo(
    () =>
      photos.map((photo, index) => ({
        ...photo,
        thumbnailUrl: getGoogleDriveDirectViewUrl(photo.id),
        hdUrl: getGoogleDriveHdViewUrl(photo.id),
        heightClass: PHOTO_HEIGHTS[index % PHOTO_HEIGHTS.length],
      })),
    [photos],
  )

  const selectedCount = selectedPhotos.size

  const toggleFavorite = (fileId) => {
    setSelectedPhotos((previousSelection) => {
      const nextSelection = new Set(previousSelection)

      if (nextSelection.has(fileId)) {
        nextSelection.delete(fileId)
      } else {
        nextSelection.add(fileId)
      }

      return nextSelection
    })
  }

  const handleUploadPhotos = async (event) => {
    const files = Array.from(event.target.files || [])

    if (files.length === 0) {
      return
    }

    try {
      const uploadedPhotos = await uploadFiles(files)

      const drivePhotos = uploadedPhotos.map((photo) => ({
        id: photo.id,
        title: photo.title,
        source: 'drive',
      }))

      setPhotos((previousPhotos) => [...drivePhotos, ...previousPhotos])
    } catch (error) {
      // Feedback de erro ja fica disponivel no hook.
    } finally {
      event.target.value = ''
    }
  }

  const sendSelectionToWhatsApp = () => {
    const selectedIds = Array.from(selectedPhotos)

    if (selectedIds.length === 0) {
      return
    }

    const message = `Olá! Segue minha seleção para encadernação:\n\n${selectedIds
      .map((id, index) => `${index + 1}. ${id}`)
      .join('\n')}`

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen bg-[#050505] text-zinc-100">
      <Header selectedCount={selectedCount} />

      <section id="home" className="mx-auto w-full max-w-7xl px-4 pb-32 pt-36 sm:px-8">
        <div className="mb-7 grid animate-fade-in gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-xl border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-zinc-900/20 p-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-amber-300/90">Montagem Inteligente</p>
            <h1 className="mt-2 text-2xl font-semibold text-zinc-100 sm:text-3xl">
              Escolha as imagens do seu álbum
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-zinc-400">
              Selecione com o coração, visualize em alta no modal e envie sua lista para produção da
              encadernação em um clique.
            </p>
          </div>

          <UploadPanel
            isUploading={isUploading}
            uploadFeedback={uploadFeedback}
            onUploadPhotos={handleUploadPhotos}
          />
        </div>

        <div
          id="menu"
          className="mb-6 grid gap-3 text-xs uppercase tracking-[0.2em] text-zinc-300 sm:grid-cols-2 lg:grid-cols-4"
        >
          {['Impressões', 'Álbuns Fotográficos', 'Caixas Premium', 'Carteira Digital'].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 transition-colors hover:border-amber-300/50 hover:text-amber-300"
            >
              {item}
            </div>
          ))}
        </div>

        <Gallery
          photos={photosWithUrl}
          selectedPhotos={selectedPhotos}
          onOpenLightbox={setActivePhoto}
          onToggleFavorite={toggleFavorite}
        />
      </section>

      <Footer />

      <SelectionModal activePhoto={activePhoto} onClose={() => setActivePhoto(null)} />
      <WhatsAppButton selectedCount={selectedCount} onSendSelection={sendSelectionToWhatsApp} />
    </main>
  )
}

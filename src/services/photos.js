import photosData from '../data/photos.json'

// Serviço responsável por fornecer a lista de fotos da galeria.
// Hoje retorna JSON local; no futuro pode trocar para fetch/API sem alterar o App.
export async function getGalleryPhotos() {
  return photosData
}

// Converte um ID de arquivo do Google Drive em URL direta para visualização da imagem.
// Exemplo de saída: https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600
export function getGoogleDriveDirectViewUrl(fileId, size = 'w1600') {
  // Proteção para evitar URLs inválidas quando o ID não existe.
  if (!fileId || typeof fileId !== 'string') {
    return ''
  }

  // Endpoint de thumbnail do Drive com tamanho configurável.
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=${size}`
}

export function getGoogleDriveHdViewUrl(fileId) {
  if (!fileId || typeof fileId !== 'string') {
    return ''
  }

  return `https://drive.google.com/uc?export=view&id=${fileId}`
}

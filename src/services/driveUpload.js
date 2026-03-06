const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/heic'])
const DEFAULT_MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024

function getMaxFileSizeBytes() {
  const configuredMaxMb = Number(import.meta.env.VITE_MAX_UPLOAD_MB)

  if (Number.isNaN(configuredMaxMb) || configuredMaxMb <= 0) {
    return DEFAULT_MAX_FILE_SIZE_BYTES
  }

  return Math.floor(configuredMaxMb * 1024 * 1024)
}

function validateFileBeforeUpload(file) {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error(`Arquivo não permitido: ${file.name}. Formato aceito: JPG, PNG, WEBP e HEIC.`)
  }

  const maxSizeBytes = getMaxFileSizeBytes()

  if (file.size > maxSizeBytes) {
    const maxMb = Math.floor(maxSizeBytes / (1024 * 1024))
    throw new Error(`Arquivo muito grande: ${file.name}. Limite: ${maxMb}MB.`)
  }
}

async function uploadSinglePhoto(file, endpointUrl) {
  validateFileBeforeUpload(file)
  const formData = new FormData()
  formData.append('files', file)

  const response = await fetch(endpointUrl, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`Upload falhou para ${file.name}. Código: ${response.status}`)
  }

  const payload = await response.json()

  if (!payload?.success || !Array.isArray(payload?.files) || payload.files.length === 0) {
    throw new Error(payload?.error || `Upload inválido para ${file.name}.`)
  }

  const uploadedFile = payload.files[0]

  return {
    id: uploadedFile.id,
    title: uploadedFile.title || file.name,
  }
}

export async function uploadPhotosToDrive(files) {
  const endpointUrl = import.meta.env.VITE_UPLOAD_API_URL || '/api/upload-drive'

  if (!endpointUrl) {
    throw new Error(
      'Configuração ausente: defina VITE_UPLOAD_API_URL no arquivo .env para enviar ao backend.',
    )
  }

  const uploads = files.map((file) => uploadSinglePhoto(file, endpointUrl))
  return Promise.all(uploads)
}

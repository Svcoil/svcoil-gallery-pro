import { useState } from 'react'
import { uploadPhotosToDrive } from '../services/driveUpload'

export function useDriveUpload() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadFeedback, setUploadFeedback] = useState('')

  const uploadFiles = async (files) => {
    if (!Array.isArray(files) || files.length === 0) {
      return []
    }

    setIsUploading(true)
    setUploadFeedback('Enviando arquivos para o Google Drive...')

    try {
      const uploadedPhotos = await uploadPhotosToDrive(files)

      if (uploadedPhotos.length === 0) {
        setUploadFeedback('Nenhum arquivo foi enviado.')
        return []
      }

      setUploadFeedback(`${uploadedPhotos.length} arquivo(s) enviado(s) com sucesso.`)
      return uploadedPhotos
    } catch (error) {
      setUploadFeedback(error.message || 'Falha ao enviar os arquivos para o Google Drive.')
      throw error
    } finally {
      setIsUploading(false)
    }
  }

  return {
    isUploading,
    uploadFeedback,
    uploadFiles,
  }
}

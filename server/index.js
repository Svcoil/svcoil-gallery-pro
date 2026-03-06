import 'dotenv/config'
import express from 'express'
import multer from 'multer'

const app = express()

const SERVER_PORT = Number(process.env.SERVER_PORT || 8787)
const MAX_UPLOAD_MB = Number(process.env.MAX_UPLOAD_MB || 20)
const MAX_FILES_PER_REQUEST = Number(process.env.MAX_FILES_PER_REQUEST || 20)
const MAX_UPLOAD_BYTES = Math.floor(MAX_UPLOAD_MB * 1024 * 1024)
const DRIVE_APPS_SCRIPT_URL = process.env.DRIVE_APPS_SCRIPT_URL
const DRIVE_APPS_SCRIPT_TOKEN = process.env.DRIVE_APPS_SCRIPT_TOKEN
const FRONTEND_ALLOWED_ORIGIN = process.env.FRONTEND_ALLOWED_ORIGIN || 'http://localhost:5173'

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/heic'])

if (!DRIVE_APPS_SCRIPT_URL || !DRIVE_APPS_SCRIPT_TOKEN) {
  console.warn(
    '[WARN] DRIVE_APPS_SCRIPT_URL/DRIVE_APPS_SCRIPT_TOKEN nao configurados. Upload nao vai funcionar ate configurar .env.',
  )
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: MAX_FILES_PER_REQUEST,
  },
})

app.use(express.json({ limit: '1mb' }))

app.use((req, res, next) => {
  const origin = req.headers.origin

  if (origin && origin === FRONTEND_ALLOWED_ORIGIN) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Methods', 'POST,GET,OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  next()
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/upload-drive', upload.array('files'), async (req, res) => {
  try {
    const origin = req.headers.origin

    if (origin && origin !== FRONTEND_ALLOWED_ORIGIN) {
      res.status(403).json({ success: false, error: 'Origem nao autorizada.' })
      return
    }

    const files = req.files || []

    if (!Array.isArray(files) || files.length === 0) {
      res.status(400).json({ success: false, error: 'Nenhum arquivo recebido.' })
      return
    }

    if (!DRIVE_APPS_SCRIPT_URL || !DRIVE_APPS_SCRIPT_TOKEN) {
      res.status(500).json({ success: false, error: 'Servidor sem configuracao de upload.' })
      return
    }

    const uploads = await Promise.all(
      files.map(async (file) => {
        if (!ALLOWED_IMAGE_TYPES.has(file.mimetype)) {
          throw new Error(`Tipo nao permitido: ${file.originalname}`)
        }

        if (file.size > MAX_UPLOAD_BYTES) {
          throw new Error(`Arquivo excede o limite: ${file.originalname}`)
        }

        const base64Data = file.buffer.toString('base64')
        const separator = DRIVE_APPS_SCRIPT_URL.includes('?') ? '&' : '?'
        const endpoint = `${DRIVE_APPS_SCRIPT_URL}${separator}token=${encodeURIComponent(
          DRIVE_APPS_SCRIPT_TOKEN,
        )}`

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fileName: file.originalname,
            mimeType: file.mimetype,
            base64Data,
          }),
        })

        if (!response.ok) {
          throw new Error(`Falha no upload para Drive (${response.status})`)
        }

        const payload = await response.json()

        if (!payload?.success || !payload?.fileId) {
          throw new Error(payload?.error || `Resposta invalida para ${file.originalname}`)
        }

        return {
          id: payload.fileId,
          title: payload.fileName || file.originalname,
        }
      }),
    )

    res.json({ success: true, files: uploads })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message || 'Falha no upload.' })
  }
})

app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Rota nao encontrada.' })
})

app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      res.status(400).json({ success: false, error: `Arquivo excede o limite de ${MAX_UPLOAD_MB}MB.` })
      return
    }

    if (error.code === 'LIMIT_FILE_COUNT') {
      res
        .status(400)
        .json({ success: false, error: `Quantidade maxima por envio: ${MAX_FILES_PER_REQUEST}.` })
      return
    }
  }

  res.status(500).json({ success: false, error: 'Erro interno no servidor de upload.' })
})

app.listen(SERVER_PORT, () => {
  console.log(`[server] Upload proxy rodando na porta ${SERVER_PORT}`)
})

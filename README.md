# Galeria de Fotos (React + Tailwind)

Este projeto é uma galeria de fotos para fotógrafo profissional com seleção de favoritas.

## O que cada arquivo faz

- `index.html`: página base do Vite. Contém o `#root` onde o React é renderizado.
- `vite.config.js`: configuração do Vite e plugin React.
- `tailwind.config.js`: define onde o Tailwind procura classes e permite estender tema.
- `postcss.config.js`: ativa `tailwindcss` e `autoprefixer`.
- `src/main.jsx`: ponto de entrada do React. Renderiza `<App />`.
- `src/App.jsx`: tela principal da galeria (layout, grid responsivo, estado de favoritas e interação de clique).
- `src/index.css`: estilos globais e diretivas do Tailwind.
- `src/services/photos.js`: serviço de dados da galeria (hoje retorna JSON local; depois pode usar API).
- `src/utils/googleDrive.js`: função utilitária que converte ID do Google Drive em URL direta de visualização.
- `src/data/photos.json`: lista de fotos com `id` e `title`.

## Observação sobre comentários

Arquivos JSON (`photos.json` e `package.json`) não aceitam comentários por padrão. Por isso, a explicação deles fica aqui no README.

## Função de URL Google Drive

A função principal é:

`getGoogleDriveDirectViewUrl(fileId, size = 'w1600')`

Ela retorna:

`https://drive.google.com/thumbnail?id=ID_DO_ARQUIVO&sz=w1600`

## Seleção de favoritas

No `App.jsx`, o estado `selectedPhotos` (um `Set`) guarda os IDs das fotos selecionadas. Ao clicar numa foto, a função `toggleFavorite` adiciona ou remove o ID do conjunto.

## Upload real para Google Drive (seguro com backend)

Agora o upload passa por um backend local (`server/index.js`).
Assim, o token do Google Apps Script fica no servidor e nao no navegador do cliente.

### 1) Criar endpoint no Google Apps Script

1. Acesse `https://script.google.com` e crie um projeto.
2. Cole o codigo abaixo em `Code.gs`.
3. Troque `PASTE_DRIVE_FOLDER_ID_HERE` pelo ID da pasta no Drive.
4. Em `Configuracoes do projeto` -> `Propriedades do script`, crie `DRIVE_UPLOAD_TOKEN`.
5. Publique como `Aplicativo da Web` e copie a URL `/exec`.

```javascript
const FOLDER_ID = 'PASTE_DRIVE_FOLDER_ID_HERE'
const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024
const ALLOWED_TYPES = {
  'image/jpeg': true,
  'image/png': true,
  'image/webp': true,
  'image/heic': true,
}

function doPost(e) {
  try {
    const token = e.parameter && e.parameter.token
    const expectedToken = PropertiesService.getScriptProperties().getProperty('DRIVE_UPLOAD_TOKEN')

    if (!expectedToken || token !== expectedToken) {
      return jsonResponse({ success: false, error: 'Nao autorizado.' })
    }

    const body = JSON.parse(e.postData.contents)

    if (!body.fileName || !body.base64Data) {
      return jsonResponse({ success: false, error: 'Payload invalido.' })
    }

    if (!ALLOWED_TYPES[body.mimeType]) {
      return jsonResponse({ success: false, error: 'Tipo de arquivo nao permitido.' })
    }

    const bytes = Utilities.base64Decode(body.base64Data)

    if (bytes.length > MAX_FILE_SIZE_BYTES) {
      return jsonResponse({ success: false, error: 'Arquivo excede limite de 20MB.' })
    }

    const blob = Utilities.newBlob(bytes, body.mimeType || 'application/octet-stream', body.fileName)
    const folder = DriveApp.getFolderById(FOLDER_ID)
    const file = folder.createFile(blob)

    return jsonResponse({
      success: true,
      fileId: file.getId(),
      fileName: file.getName(),
      webViewLink: file.getUrl(),
    })
  } catch (error) {
    return jsonResponse({ success: false, error: String(error) })
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON)
}
```

### 2) Configurar variaveis no projeto

Crie `.env` na raiz com base no `.env.example`:

```env
VITE_UPLOAD_API_URL=/api/upload-drive
VITE_MAX_UPLOAD_MB=20

SERVER_PORT=8787
FRONTEND_ALLOWED_ORIGIN=http://localhost:5173
DRIVE_APPS_SCRIPT_URL=https://script.google.com/macros/s/SEU_DEPLOYMENT_ID/exec
DRIVE_APPS_SCRIPT_TOKEN=troque-por-um-token-forte
MAX_UPLOAD_MB=20
MAX_FILES_PER_REQUEST=20
```

### 3) Rodar em desenvolvimento

Use dois terminais:

1. Terminal 1: `npm run dev:server`
2. Terminal 2: `npm run dev`

No dev, o Vite faz proxy de `/api` para `http://localhost:8787` via `vite.config.js`.

### 4) Fluxo implementado

- `server/index.js`: recebe multipart, valida origem/tipo/tamanho, injeta token no servidor e envia ao Apps Script.
- `src/services/driveUpload.js`: envia arquivos para o backend (`/api/upload-drive`) com `FormData`.
- `src/App.jsx`: exibe status e inclui na galeria os IDs retornados do Drive.

### Observacoes de seguranca

- Token nao fica mais exposto no frontend.
- Ainda e recomendado adicionar autenticacao de usuario e rate limit no backend se o sistema ficar publico.

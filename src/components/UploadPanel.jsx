export function UploadPanel({ isUploading, uploadFeedback, onUploadPhotos }) {
  return (
    <div className="rounded-xl border border-amber-300/30 bg-amber-300/10 p-6">
      <p className="text-[11px] uppercase tracking-[0.24em] text-amber-300">Enviar fotos</p>
      <p className="mt-2 text-sm text-zinc-200">
        Adicione fotos do seu computador para selecionar aqui na galeria.
      </p>
      <label className="mt-4 flex cursor-pointer items-center justify-center rounded-xl border border-amber-300/40 bg-black/35 px-4 py-3 text-sm font-medium text-amber-200 transition-colors hover:bg-black/60">
        {isUploading ? 'Enviando para Drive...' : 'Selecionar Fotos'}
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={onUploadPhotos}
          disabled={isUploading}
        />
      </label>
      {uploadFeedback && <p className="mt-3 text-xs text-zinc-300">{uploadFeedback}</p>}
    </div>
  )
}

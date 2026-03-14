import { useId } from 'react'

export type SelectedFileMeta = {
  name: string
  size: string
}

type Props = {
  id: string
  label: string
  description: string
  accept: string
  selected: SelectedFileMeta | null
  onFileSelected: (file: File | null) => void
}

export function FileUpload({
  id,
  label,
  description,
  accept,
  selected,
  onFileSelected,
}: Props) {
  const autoId = useId()
  const inputId = `${id}-${autoId}`

  return (
    <div className="uploadCard">
      <div className="uploadHeader">
        <div>
          <label className="uploadLabel" htmlFor={inputId}>
            {label}
          </label>
          <p className="uploadDescription">{description}</p>
        </div>
      </div>

      <div className="uploadBody">
        <input
          id={inputId}
          className="fileInput"
          type="file"
          accept={accept}
          onChange={(e) => {
            const file = e.currentTarget.files?.[0] ?? null
            onFileSelected(file)
          }}
        />

        {selected ? (
          <div className="fileMeta" role="status" aria-live="polite">
            <div className="fileMetaRow">
              <span className="fileMetaLabel">File</span>
              <span className="fileMetaValue" title={selected.name}>
                {selected.name}
              </span>
            </div>
            <div className="fileMetaRow">
              <span className="fileMetaLabel">Size</span>
              <span className="fileMetaValue">{selected.size}</span>
            </div>
          </div>
        ) : (
          <div className="fileMetaPlaceholder" aria-hidden="true">
            No file selected
          </div>
        )}
      </div>
    </div>
  )
}


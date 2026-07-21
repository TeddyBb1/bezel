/**
 * FileDrop — click-or-drag file intake with a mono file list. Controlled:
 * the caller owns the File[] and any upload logic.
 * Keyboard: the tray is a real button — Enter/Space opens the OS picker.
 *
 * When NOT to use: single avatar-style uploads (a plain Button + input);
 * folder trees or huge batches — raise it.
 */
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import "./filedrop.css";

export interface FileDropProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  title?: ReactNode;
  hint?: ReactNode;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileDrop({
  files,
  onFilesChange,
  accept,
  multiple = false,
  title = "Drop files or click to browse",
  hint,
}: FileDropProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragover, setDragover] = useState(false);

  function addFiles(incoming: FileList | null) {
    if (!incoming) return;
    const next = multiple ? [...files, ...Array.from(incoming)] : Array.from(incoming).slice(0, 1);
    onFilesChange(next);
  }

  return (
    <div>
      <button
        type="button"
        className="bz-filedrop"
        data-dragover={dragover || undefined}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragover(true);
        }}
        onDragLeave={() => setDragover(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragover(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <span className="bz-filedrop__title">{title}</span>
        {hint != null && <span className="bz-filedrop__hint">{hint}</span>}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      {files.length > 0 && (
        <ul className="bz-filedrop-list">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`} className="bz-filedrop-list__item">
              {file.name}
              <span className="bz-filedrop-list__size">{formatSize(file.size)}</span>
              <button
                type="button"
                className="bz-filedrop-list__remove"
                aria-label={`Remove ${file.name}`}
                onClick={() => onFilesChange(files.filter((_, j) => j !== i))}
              >
                <Icon name="x" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

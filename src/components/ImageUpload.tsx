import { useRef, useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { useT } from "@/i18n";

interface Props {
  value: string;
  onChange: (dataUrl: string) => void;
  label: string;
  aspect?: string; // e.g. "aspect-[4/3]"
  height?: string; // e.g. "h-56"
}

export function ImageUpload({
  value,
  onChange,
  label,
  aspect = "aspect-[4/3]",
  height,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const t = useT();

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      {label && (
        <div className="text-[11px] font-medium tracking-wider uppercase text-cool-500 mb-1.5">
          {label}
        </div>
      )}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative ${aspect} ${height ?? ""} rounded-md border-2 border-dashed cursor-pointer overflow-hidden group transition-all ${
          isDragging
            ? "border-gold-500 bg-gold-500/10"
            : value
              ? "border-transparent"
              : "border-ink-900/20 hover:border-ink-900/50 bg-white"
        }`}
      >
        {value ? (
          <>
            <img
              src={value}
              alt="uploaded"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-ink-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
              aria-label="Remove"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-cool-500 gap-2 p-4 text-center">
            <div className="w-10 h-10 rounded-full bg-ink-900/5 flex items-center justify-center">
              <Upload size={16} />
            </div>
            <div className="text-xs">
              <span className="font-medium text-ink-900">{t("upload_click")}</span>
              <span>{t("upload_or_drag")}</span>
            </div>
            <div className="text-[10px] text-cool-400 flex items-center gap-1">
              <ImageIcon size={10} /> JPG / PNG / WEBP
            </div>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}

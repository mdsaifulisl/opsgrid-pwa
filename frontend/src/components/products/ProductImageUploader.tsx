import React, { useRef, useState } from "react";
import { Upload, X, ImagePlus } from "lucide-react";

interface ProductImageUploaderProps {
  value?: string;
  onChange: (dataUrl: string | undefined) => void;
  maxSizeMB?: number;
}

export const ProductImageUploader: React.FC<ProductImageUploaderProps> = ({
  value,
  onChange,
  maxSizeMB = 2,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const processFile = (file: File | undefined) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError("Please select a valid image file (PNG, JPG, WEBP).");
      return;
    }

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      setFileError(`Image size must be ${maxSizeMB}MB or less.`);
      return;
    }

    setFileError(null);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setFileError("Could not read the selected image file.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const handleRemove = () => {
    setFileError(null);
    onChange(undefined);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative rounded-xl border-2 border-dashed p-5 transition flex flex-col sm:flex-row items-center gap-4 ${
          isDragging
            ? "border-brand-primary bg-brand-soft/50"
            : "border-border-subtle bg-surface-canvas"
        }`}
      >
        <div className="h-24 w-24 rounded-xl border border-border-subtle bg-surface-card overflow-hidden flex items-center justify-center shrink-0">
          {value ? (
            <img
              src={value}
              alt="Product preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus className="h-7 w-7 text-text-muted" />
          )}
        </div>

        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="text-sm font-medium text-text-primary">
            Upload product image from folder
          </div>
          <p className="text-xs text-text-muted">
            Drag & drop an image here, or browse your computer/phone. Max {maxSizeMB}MB.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium"
            >
              <Upload className="h-3.5 w-3.5" />
              {value ? "Change Image" : "Choose File"}
            </button>

            {value && (
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-border-subtle bg-surface-card text-xs font-medium text-status-danger-text hover:bg-status-danger-bg"
              >
                <X className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => processFile(e.target.files?.[0])}
          className="hidden"
        />
      </div>

      {fileError && (
        <p className="text-xs font-medium text-status-danger-text">{fileError}</p>
      )}
    </div>
  );
};

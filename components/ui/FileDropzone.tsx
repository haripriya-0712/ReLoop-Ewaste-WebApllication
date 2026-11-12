"use client";

import React, { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { UploadCloud, X, Image as ImageIcon, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FileItem {
  id: string;
  file?: File;
  previewUrl: string;
  name: string;
  size?: number;
}

export interface FileDropzoneProps {
  files: FileItem[];
  onChange: (files: FileItem[]) => void;
  maxFiles?: number;
  maxSizeMB?: number;
  accept?: string[];
  disabled?: boolean;
  className?: string;
  label?: string;
  helperText?: string;
}

export function FileDropzone({
  files,
  onChange,
  maxFiles = 5,
  maxSizeMB = 10,
  accept = ["image/jpeg", "image/png", "image/webp"],
  disabled = false,
  className,
  label = "Upload Device Photos",
  helperText = "PNG, JPG or WEBP up to 10MB each (clear photos of device and any damage)",
}: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = (fileList: FileList | File[]) => {
    setErrorMsg(null);
    const addedFiles: FileItem[] = [];

    if (files.length + fileList.length > maxFiles) {
      setErrorMsg(`Maximum ${maxFiles} photos allowed`);
      return;
    }

    Array.from(fileList).forEach((file) => {
      if (!accept.includes(file.type)) {
        setErrorMsg("Unsupported file type. Please upload JPG, PNG or WEBP");
        return;
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        setErrorMsg(`File ${file.name} exceeds ${maxSizeMB}MB`);
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      addedFiles.push({
        id: Math.random().toString(36).substring(2, 9),
        file,
        previewUrl,
        name: file.name,
        size: file.size,
      });
    });

    if (addedFiles.length > 0) {
      onChange([...files, ...addedFiles]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const removeFile = (id: string) => {
    const target = files.find((f) => f.id === id);
    if (target?.previewUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(target.previewUrl);
    }
    onChange(files.filter((f) => f.id !== id));
  };

  return (
    <div className={cn("w-full space-y-3", className)}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-display font-medium text-charcoal-700 uppercase tracking-wider">
          {label}
        </label>
        <span className="text-xs text-charcoal-400 font-display">
          {files.length}/{maxFiles} photos
        </span>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && files.length < maxFiles && inputRef.current?.click()}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-7 text-center transition-all cursor-pointer",
          isDragging
            ? "border-forest-600 bg-sage-50 scale-[1.005]"
            : "border-sage-300 bg-white hover:border-forest-500 hover:bg-sage-50/50",
          disabled && "opacity-50 cursor-not-allowed pointer-events-none",
          files.length >= maxFiles && "opacity-60 cursor-not-allowed"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept.join(",")}
          className="sr-only"
          onChange={handleInputChange}
          disabled={disabled || files.length >= maxFiles}
        />
        <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center text-forest-700 mb-2">
          <UploadCloud className="w-5 h-5 stroke-[2]" />
        </div>
        <p className="text-sm font-medium text-charcoal-900">
          Click to upload or drag & drop
        </p>
        <p className="text-xs text-charcoal-500 mt-1 max-w-sm">{helperText}</p>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-1.5 text-xs text-status-error-text">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Previews grid */}
      {files.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 pt-1">
          {files.map((file) => (
            <div
              key={file.id}
              className="group relative aspect-square rounded-md border border-sage-200 overflow-hidden bg-sage-50"
            >
              <img
                src={file.previewUrl}
                alt={file.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(file.id);
                }}
                className="absolute top-1.5 right-1.5 p-1 rounded-full bg-charcoal-900/70 text-white hover:bg-status-error-text transition-colors"
                title="Remove photo"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-charcoal-900/60 p-1 text-[10px] text-white truncate px-1.5">
                {file.name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


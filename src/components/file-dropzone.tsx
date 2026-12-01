"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function FileDropzone({
  id,
  name,
  label,
  hint,
  accept,
  required = false,
  file,
  error,
  onFile,
  onClear,
}: {
  id: string;
  name: string;
  label: string;
  hint: string;
  accept: string;
  required?: boolean;
  file: File | null;
  error?: string;
  onFile: (file: File) => void;
  onClear: () => void;
}) {
  const [dragging, setDragging] = useState(false);
  const errorId = `${id}-error`;

  function take(list: FileList | null) {
    const next = list?.[0];
    if (next) onFile(next);
  }

  return (
    <div className="mt-5 grid gap-2">
      <p className="flex items-center gap-2 text-sm leading-none font-medium">
        {label}
        {required ? (
          <span className="text-signal" aria-hidden>
            *
          </span>
        ) : (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </p>
      {file ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            take(event.dataTransfer.files);
          }}
          className={cn(
            "flex items-center justify-between gap-3 rounded-md border border-dashed bg-white px-4 py-4",
            dragging ? "border-signal" : "border-line",
          )}
        >
          <p className="min-w-0 truncate text-sm font-medium text-ink">{file.name}</p>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-ink hover:text-signal"
          >
            <X className="size-4" aria-hidden />
            Remove
          </button>
        </div>
      ) : (
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            take(event.dataTransfer.files);
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed bg-white px-4 py-8 text-center",
            dragging ? "border-signal bg-signal/5" : "border-line",
          )}
        >
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#f2f1ed] text-signal">
            <Upload className="size-5" aria-hidden />
          </span>
          <span className="text-sm font-medium text-ink">{hint}</span>
          <input
            id={id}
            name={name}
            type="file"
            accept={accept}
            className="sr-only"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => {
              take(event.target.files);
              event.target.value = "";
            }}
          />
        </label>
      )}
      {error ? (
        <p id={errorId} className="text-sm text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}

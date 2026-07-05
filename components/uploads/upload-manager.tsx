"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type UploadItem = {
  id: string;
  fileName: string;
  progress: number;
  status: "queued" | "uploading" | "failed" | "completed" | "cancelled";
};

export function UploadManager() {
  const [uploads, setUploads] = useState<UploadItem[]>([]);

  const startUpload = async (file: File) => {
    const response = await fetch("/api/uploads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fileName: file.name,
        size: file.size,
      }),
    });

    if (!response.ok) {
      throw new Error("Unable to start upload");
    }

    const ticket = (await response.json()) as { id: string };

    setUploads((current) => [
      {
        id: ticket.id,
        fileName: file.name,
        progress: 0,
        status: "queued",
      },
      ...current,
    ]);

    simulateUpload(ticket.id);
  };

  const simulateUpload = (id: string) => {
    const intervalId = window.setInterval(() => {
      setUploads((current) =>
        current.map((upload) => {
          if (upload.id !== id || upload.status === "cancelled") {
            return upload;
          }

          const nextProgress = Math.min(upload.progress + 18, 100);

          if (nextProgress >= 100) {
            window.clearInterval(intervalId);
            return {
              ...upload,
              progress: 100,
              status: "completed",
            };
          }

          return {
            ...upload,
            progress: nextProgress,
            status: nextProgress > 0 ? "uploading" : "queued",
          };
        }),
      );
    }, 350);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700">
              Attachments
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">
              Upload specs and rollout assets
            </h1>
          </div>
        </div>

        <label className="mt-6 flex cursor-pointer items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
          <input
            type="file"
            className="sr-only"
            onChange={async (event) => {
              const file = event.target.files?.[0];

              if (!file) {
                return;
              }

              await startUpload(file);
              event.target.value = "";
            }}
          />
          <span className="max-w-sm text-sm leading-6 text-slate-500">
            Drop a file here or click to select a screenshot, design spec, or
            release artifact.
          </span>
        </label>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-slate-950">Upload queue</h2>
        <div className="mt-6 space-y-4">
          {uploads.map((upload) => (
            <div
              key={upload.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-950">{upload.fileName}</p>
                  <p className="mt-1 text-sm capitalize text-slate-500">
                    {upload.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    className="bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
                    onClick={() =>
                      setUploads((current) =>
                        current.map((item) =>
                          item.id === upload.id
                            ? { ...item, status: "cancelled" }
                            : item,
                        ),
                      )
                    }
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setUploads((current) =>
                        current.map((item) =>
                          item.id === upload.id
                            ? { ...item, status: "uploading", progress: 0 }
                            : item,
                        ),
                      );
                      simulateUpload(upload.id);
                    }}
                  >
                    Retry
                  </Button>
                </div>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-slate-950 transition-[width]"
                  style={{ width: `${upload.progress}%` }}
                />
              </div>
            </div>
          ))}

          {!uploads.length ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
              No uploads yet.
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
}

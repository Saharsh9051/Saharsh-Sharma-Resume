import { PROFILE } from '../data/resumeData';

export const RESUME_DOWNLOAD_FILENAME = 'Saharsh_Sharma_Resume.pdf';

const PDF_MAGIC_HEADER = [0x25, 0x50, 0x44, 0x46, 0x2d]; // "%PDF-"

let cachedPdfBlob: Blob | null = null;
let cachedPdfBytesLength = 0;
let pendingFetch: Promise<Blob> | null = null;

/**
 * Verifies that a byte buffer begins with the standard "%PDF-" signature.
 */
export function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.byteLength < PDF_MAGIC_HEADER.length) {
    return false;
  }
  for (let i = 0; i < PDF_MAGIC_HEADER.length; i += 1) {
    if (bytes[i] !== PDF_MAGIC_HEADER[i]) {
      return false;
    }
  }
  return true;
}

/**
 * Resolves a root-relative or relative asset path against the current document base URL.
 */
export function resolveResumeAssetUrl(assetPath: string, baseHref: string): string {
  return new URL(assetPath, baseHref).toString();
}

async function fetchResumeBlob(assetPath: string): Promise<Blob> {
  if (cachedPdfBlob) {
    return cachedPdfBlob;
  }
  if (pendingFetch) {
    return pendingFetch;
  }

  pendingFetch = (async () => {
    const resolvedUrl = resolveResumeAssetUrl(assetPath, window.location.href);
    const response = await fetch(resolvedUrl, {
      method: 'GET',
      credentials: 'same-origin',
    });

    if (!response.ok) {
      throw new Error(`Resume file request failed (${response.status}).`);
    }

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    if (!isValidPdfBytes(bytes)) {
      throw new Error('Downloaded file was not a valid PDF document.');
    }

    const blob = new Blob([bytes], { type: 'application/pdf' });
    cachedPdfBlob = blob;
    cachedPdfBytesLength = bytes.byteLength;
    return blob;
  })();

  try {
    return await pendingFetch;
  } finally {
    pendingFetch = null;
  }
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60_000);
}

/**
 * Silently preloads the exact attached PDF into memory so clicking Download
 * executes synchronously within the user's click gesture.
 */
export function preloadResumePdf(assetPath: string = PROFILE.resumePdfPath): void {
  if (typeof window === 'undefined' || cachedPdfBlob || pendingFetch) {
    return;
  }
  void fetchResumeBlob(assetPath).catch(() => {
    // Retry cleanly when the user clicks Download.
  });
}

export interface ResumeDownloadResult {
  ok: boolean;
  byteLength?: number;
  error?: string;
}

/**
 * Downloads the exact attached PDF resume. Uses the preloaded Blob synchronously
 * inside the user click gesture when available, or fetches and validates on demand.
 */
export async function downloadResumePdf(
  assetPath: string = PROFILE.resumePdfPath,
  filename: string = RESUME_DOWNLOAD_FILENAME
): Promise<ResumeDownloadResult> {
  try {
    if (cachedPdfBlob) {
      triggerBlobDownload(cachedPdfBlob, filename);
      return { ok: true, byteLength: cachedPdfBytesLength };
    }

    const blob = await fetchResumeBlob(assetPath);
    triggerBlobDownload(blob, filename);
    return { ok: true, byteLength: blob.size };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Unable to download resume PDF.',
    };
  }
}

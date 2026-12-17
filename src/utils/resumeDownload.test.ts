import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROFILE } from '../data/resumeData';
import {
  isValidPdfBytes,
  resolveResumeAssetUrl,
  RESUME_DOWNLOAD_FILENAME,
} from './resumeDownload';

test('isValidPdfBytes accepts real attached PDF bytes from public/assets/aistudio', () => {
  const filePath = path.resolve(process.cwd(), 'public', PROFILE.resumePdfPath.replace(/^\//, ''));
  const fileBuffer = fs.readFileSync(filePath);
  assert.ok(fileBuffer.byteLength > 100_000, 'Attached resume PDF should be non-empty');
  assert.equal(isValidPdfBytes(new Uint8Array(fileBuffer)), true);
});

test('isValidPdfBytes rejects HTML fallback or truncated payloads', () => {
  const htmlBytes = new TextEncoder().encode('<!doctype html><html></html>');
  assert.equal(isValidPdfBytes(htmlBytes), false);
  assert.equal(isValidPdfBytes(new Uint8Array([0x25, 0x50])), false);
});

test('resolveResumeAssetUrl resolves root-relative asset paths cleanly', () => {
  const resolved = resolveResumeAssetUrl(
    PROFILE.resumePdfPath,
    'https://example.run.app/#contact'
  );
  assert.equal(
    resolved,
    'https://example.run.app/assets/aistudio/Saharsh_Sharma_ISV_-_Updated_Resume_f4abb646.pdf'
  );
  assert.equal(RESUME_DOWNLOAD_FILENAME, 'Saharsh_Sharma_Resume.pdf');
});

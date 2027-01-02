import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
  optimizeDeps: {
    include: ['mermaid'],
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 850,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');

          // Per-exam chunks for large CSC10008 mock exam suite (5 x 80-question exams)
          const csc10008ExamMatch = /\/src\/data\/mockExams\/csc10008\/(exam\d+)\.ts$/.exec(
            normalized
          );
          if (csc10008ExamMatch) {
            return `data-mock-csc10008-${csc10008ExamMatch[1]}`;
          }

          // Per-subject mock exam chunks (scales cleanly across all 8 subjects)
          const mockExamSubjectMatch = /\/src\/data\/mockExams\/([A-Za-z]{3}\d{5})(?:\.ts|\/)/.exec(
            normalized
          );
          if (mockExamSubjectMatch) {
            return `data-mock-${mockExamSubjectMatch[1].toLowerCase()}`;
          }
          if (normalized.includes('/src/data/mockExams/')) {
            return 'data-mock-exams';
          }

          // Per-subject exam prep guide chunks (scales cleanly across subjects)
          const examPrepSubjectMatch = /\/src\/data\/examPrep\/([A-Za-z]{3}\d{5})(?:\.ts|\/)/.exec(
            normalized
          );
          if (examPrepSubjectMatch) {
            return `data-exam-prep-${examPrepSubjectMatch[1].toLowerCase()}`;
          }
          if (normalized.includes('/src/data/examPrep/')) {
            return 'data-exam-prep';
          }

          // Per-subject data chunks (scales cleanly as each subject's theory is ingested)
          if (normalized.endsWith('/src/data/schedule.ts')) {
            return 'data-schedule';
          }
          const subjectDirMatch = /\/src\/data\/([a-z]{3}\d{5})\//.exec(normalized);
          if (subjectDirMatch) {
            return `data-${subjectDirMatch[1]}`;
          }
          const subjectFileMatch = /\/src\/data\/([A-Z]{3}\d{5})\.ts$/.exec(normalized);
          if (subjectFileMatch) {
            return `data-${subjectFileMatch[1].toLowerCase()}`;
          }

          // Vendor chunks
          if (
            normalized.includes('/node_modules/react/') ||
            normalized.includes('/node_modules/react-dom/') ||
            normalized.includes('/node_modules/scheduler/')
          ) {
            return 'react';
          }
          if (normalized.includes('/node_modules/lucide-react/')) {
            return 'icons';
          }
          if (normalized.includes('/node_modules/katex/')) {
            return 'katex';
          }
          if (normalized.includes('/node_modules/highlight.js/')) {
            return 'hljs';
          }

          return undefined;
        },
      },
    },
  },
});

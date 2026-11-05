import React, { useRef, useState } from 'react';
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  AlertCircle,
  FileCheck
} from 'lucide-react';
import { parseExcelOrCsvFile, downloadSampleExcelTemplate } from '@/utils/excelParser';
import { toast } from '@/store/useToastStore';

export default function SegmentationUploader({
  onDataLoaded,
  currentFileInfo,
  isLoading,
  setIsLoading
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  const handleFileProcess = async (file) => {
    if (!file) return;

    const validExtensions = ['xlsx', 'xls', 'csv'];
    const ext = file.name.split('.').pop().toLowerCase();

    if (!validExtensions.includes(ext)) {
      setUploadError('Please upload an Excel (.xlsx, .xls) or CSV file.');
      toast.error('Invalid file type. Please upload .xlsx, .xls, or .csv');
      return;
    }

    setUploadError(null);
    setIsLoading(true);

    try {
      const result = await parseExcelOrCsvFile(file);
      onDataLoaded(result.customers, {
        fileName: result.fileName,
        fileSize: result.fileSize,
        totalRows: result.totalRows,
        sheetName: result.sheetName || 'Sheet 1',
        columns: result.columns || [],
      });
      toast.success(`Successfully loaded ${result.totalRows} customers from ${result.fileName}!`);
    } catch (err) {
      console.error('Error parsing file:', err);
      setUploadError(err.message || 'Failed to read Excel file. Please ensure valid format.');
      toast.error(err.message || 'Error parsing file.');
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white dark:bg-[#111319] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs transition-all">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-100 dark:border-zinc-800/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[11px] font-mono uppercase tracking-wider mb-1.5 border border-zinc-200 dark:border-zinc-700/60">
            <Sparkles className="w-3 h-3 text-indigo-500" /> Excel Cohort Ingestion
          </div>
          <h2 className="text-base font-semibold text-zinc-950 dark:text-white tracking-tight">
            Import Customer Excel Dataset
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Upload customer spreadsheet records to generate multi-dimensional segmentations across Age, Gender & Location.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={downloadSampleExcelTemplate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition shadow-xs"
            title="Download formatted sample template"
          >
            <Download className="w-3.5 h-3.5 text-zinc-400" />
            Download Template
          </button>
        </div>
      </div>

      {/* Upload Box or Current File Status */}
      <div className="mt-5">
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx, .xls, .csv"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileProcess(e.target.files[0]);
            }
          }}
        />

        {currentFileInfo ? (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-700/60">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200 dark:border-emerald-900/60 shadow-xs">
                <FileCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-zinc-900 dark:text-white truncate">
                    {currentFileInfo.fileName}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80">
                    Active
                  </span>
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-2 mt-0.5 font-mono text-[11px]">
                  <span>{currentFileInfo.totalRows} Customers</span>
                  <span>•</span>
                  <span>{currentFileInfo.fileSize || 'Spreadsheet'}</span>
                  {currentFileInfo.sheetName && (
                    <>
                      <span>•</span>
                      <span>Sheet: {currentFileInfo.sheetName}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition shadow-xs"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                Replace File
              </button>
            </div>
          </div>
        ) : (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border border-dashed rounded-xl p-8 text-center cursor-pointer transition duration-150 ${
              isDragging
                ? 'border-indigo-500 bg-indigo-50/30 dark:bg-indigo-950/20'
                : 'border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 bg-zinc-50/40 dark:bg-zinc-800/20'
            }`}
          >
            <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60 shadow-xs">
              <UploadCloud className="w-5 h-5 text-indigo-500" />
            </div>

            <h3 className="text-xs font-semibold text-zinc-900 dark:text-white">
              Drop customer Excel sheet here, or click to browse
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
              Accepts <strong className="font-medium text-zinc-700 dark:text-zinc-300">.xlsx</strong>,{' '}
              <strong className="font-medium text-zinc-700 dark:text-zinc-300">.xls</strong>, or{' '}
              <strong className="font-medium text-zinc-700 dark:text-zinc-300">.csv</strong>. Automatically maps Age, Gender, Area, and Spend.
            </p>

            <div className="flex items-center justify-center gap-1.5 mt-3.5 text-[10px] text-zinc-400 font-mono">
              <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60">Age</span>
              <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60">Gender</span>
              <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60">Area/City</span>
              <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60">Spend</span>
            </div>
          </div>
        )}

        {/* Error notification */}
        {uploadError && (
          <div className="mt-3 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}
      </div>
    </div>
  );
}

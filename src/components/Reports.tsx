/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileSpreadsheet, 
  Trash2, 
  Download, 
  CheckCircle, 
  XCircle, 
  Filter, 
  ChevronLeft, 
  ChevronRight
} from "lucide-react";
import { TestCase } from "../types";

interface ReportsProps {
  testCases: TestCase[];
  onResetTestCases: () => void;
  searchTerm: string;
}

export default function Reports({ testCases, onResetTestCases, searchTerm }: ReportsProps) {
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter test cases based on search term
  const filteredCases = testCases.filter((tc) => {
    const term = searchTerm.toLowerCase();
    return (
      tc.id.toLowerCase().includes(term) ||
      tc.module.toLowerCase().includes(term) ||
      tc.input.toLowerCase().includes(term) ||
      tc.expected.toLowerCase().includes(term) ||
      tc.actual.toLowerCase().includes(term) ||
      tc.status.toLowerCase().includes(term)
    );
  });

  // Calculate totals
  const totalCases = filteredCases.length;
  const passedCases = filteredCases.filter((t) => t.status === "Pass").length;
  const failedCases = filteredCases.filter((t) => t.status === "Fail").length;
  
  // Calculate pass percentage
  const passRate = totalCases > 0 ? Math.round((passedCases / totalCases) * 100) : 0;

  // Pagination bounds
  const totalPages = Math.ceil(totalCases / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCases = filteredCases.slice(startIndex, startIndex + itemsPerPage);

  // Trigger PDF print simulation
  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header and Action buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Laporan Hasil Pengujian</h2>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">Siklus pengujian V-2.4.1 (Modul Inti)</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            id="reset-reports-btn"
            onClick={onResetTestCases}
            className="px-4 py-2 bg-white text-error border border-error/50 rounded-lg text-xs font-bold hover:bg-error-container hover:text-[#93000a] transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Data Pengujian</span>
          </button>
          
          <button 
            id="download-pdf-btn"
            onClick={handleDownloadPDF}
            className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Laporan PDF</span>
          </button>
        </div>
      </div>

      {/* Bento Summary indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total stats */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-[#c3c6d7]/30 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-on-surface-variant mb-2">
            <FileSpreadsheet className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Total Tes Eksekusi</h3>
          </div>
          <div className="text-4xl font-extrabold text-on-surface py-1">{totalCases.toLocaleString()}</div>
          <p className="text-xs text-primary font-bold flex items-center gap-1 mt-2">
            <span>+12% vs rilis sebelumnya</span>
          </p>
        </div>

        {/* Pass/Fail Health status progress row */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-[#c3c6d7]/30 md:col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-3 gap-2">
            <div>
              <h3 className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Status Kesehatan Sistem</h3>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-primary">{passRate}%</span>
                <span className="text-xs font-semibold text-on-surface-variant">Pass Rate</span>
              </div>
            </div>

            {/* Sub column metrics */}
            <div className="flex gap-6 text-right">
              <div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Passed</span>
                <div className="text-lg font-bold text-primary mt-0.5">{passedCases}</div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Failed</span>
                <div className="text-lg font-bold text-error mt-0.5">{failedCases}</div>
              </div>
            </div>
          </div>

          {/* Combined Visual Custom Progress Bar */}
          <div className="w-full h-3.5 bg-surface-container rounded-full overflow-hidden flex shadow-inner border border-black/5 mt-1">
            <div 
              className="bg-primary h-full transition-all duration-500" 
              style={{ width: `${passRate}%` }}
              title={`Passed: ${passRate}%`}
            ></div>
            <div 
              className="bg-[#ba1a1a] h-full transition-all duration-500" 
              style={{ width: `${totalCases > 0 ? 100 - passRate : 0}%` }}
              title={`Failed: ${totalCases > 0 ? 100 - passRate : 0}%`}
            ></div>
          </div>
        </div>
      </div>

      {/* Reports Table container */}
      <div className="bg-white rounded-xl shadow-sm border border-[#c3c6d7]/30 overflow-hidden">
        {/* Table top toolbar */}
        <div className="px-5 py-3.5 border-b border-surface-container-highest/50 bg-surface-container-low flex justify-between items-center bg-zinc-50">
          <h3 className="text-xs font-extrabold uppercase text-on-surface-variant tracking-wider">Detail Hasil Pengujian</h3>
          <button className="text-primary hover:bg-[#dae2fd]/50 p-1.5 rounded-lg transition-colors cursor-pointer border border-[#c3c6d7]/10" title="Filter columns">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable table layer */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-surface-container-highest/60 bg-surface-container/20 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider select-none">
                <th className="p-4 pl-6">ID Test</th>
                <th className="p-4">Modul</th>
                <th className="p-4">Input Parameters</th>
                <th className="p-4">Expected Output</th>
                <th className="p-4">Actual Output</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-xs text-on-surface divide-y divide-surface-container/60 font-medium">
              {paginatedCases.length > 0 ? (
                paginatedCases.map((tc) => {
                  const isFail = tc.status === "Fail";
                  return (
                    <tr 
                      key={tc.id} 
                      className={`hover:bg-surface-container/15 transition-colors group ${
                        isFail ? "bg-red-50/15" : ""
                      }`}
                    >
                      <td className="p-4 pl-6 font-bold text-primary">{tc.id}</td>
                      <td className="p-4 text-on-surface/90 font-semibold">{tc.module}</td>
                      <td className="p-4 select-all">
                        <div className="bg-[#1E293B] text-zinc-100 rounded px-2.5 py-1.5 font-mono text-[11px] inline-block shadow-sm leading-4 max-w-xs truncate">
                          {tc.input}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-mono text-on-surface-variant bg-surface-container px-2 py-1 rounded text-[11px]">
                          {tc.expected}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`font-mono text-[11px] ${isFail ? "text-error font-semibold" : "text-on-surface-variant"}`}>
                          {tc.actual}
                        </span>
                      </td>
                      <td className="p-4 text-center select-none">
                        <span 
                          className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-bold gap-1 mt-0.5 border ${
                            isFail
                              ? "bg-red-100 text-[#ba1a1a] border-red-200"
                              : "bg-[#dbe1ff] text-[#00174b] border-[#b4c5ff]"
                          }`}
                        >
                          {isFail ? (
                            <>
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Fail</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Pass</span>
                            </>
                          )}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-zinc-400 italic">
                    No matching test cases found. Run a simulation or add a test case.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Custom Pagination controls */}
        <div className="px-5 py-3.5 border-t border-[#c3c6d7]/30 bg-white flex justify-between items-center shadow-inner select-none">
          <span className="text-xs font-semibold text-on-surface-variant">
            Menampilkan {totalCases > 0 ? startIndex + 1 : 0}-{Math.min(startIndex + itemsPerPage, totalCases)} dari {totalCases} tes
          </span>
          
          <div className="flex gap-2">
            <button 
              id="reports-prev-page"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 px-2.5 bg-surface-container border border-[#c3c6d7]/50 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-[#dae2fd]/50 transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-surface-container"
            >
              <ChevronLeft className="w-4 h-4 inline" />
            </button>
            <button 
              id="reports-next-page"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 px-2.5 bg-surface-container border border-[#c3c6d7]/50 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-[#dae2fd]/50 transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-surface-container"
            >
              <ChevronRight className="w-4 h-4 inline" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

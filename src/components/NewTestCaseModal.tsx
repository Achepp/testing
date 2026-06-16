/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Save, AlertCircle, FilePlus } from "lucide-react";
import { TestCase } from "../types";

interface NewTestCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (testCase: TestCase) => void;
}

export default function NewTestCaseModal({ isOpen, onClose, onSave }: NewTestCaseModalProps) {
  // Parameters
  const [tcId, setTcId] = useState("");
  const [module, setModule] = useState("Autentikasi Core");
  const [input, setInput] = useState(`{"usr":"admin", "pwd":"***"}`);
  const [expected, setExpected] = useState("HTTP 200 OK");
  const [actual, setActual] = useState("HTTP 200 OK");
  const [status, setStatus] = useState<"Pass" | "Fail">("Pass");

  const [validationError, setValidationError] = useState<string | null>(null);

  // Generate a random ID on open
  useEffect(() => {
    if (isOpen) {
      const code = Math.floor(100 + Math.random() * 900);
      setTcId(`TC-NEW-${code}`);
      setValidationError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tcId.trim()) {
      setValidationError("Test Case ID is required");
      return;
    }
    if (!input.trim() || !expected.trim() || !actual.trim()) {
      setValidationError("Please fill in inputs, expected, and actual output fields");
      return;
    }

    onSave({
      id: tcId.trim(),
      module,
      input: input.trim(),
      expected: expected.trim(),
      actual: actual.trim(),
      status,
      timestamp: new Date().toLocaleTimeString("id-ID")
    });
    
    // Clear & Close
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-zinc-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl border border-[#c3c6d7]/30 max-w-md w-full overflow-hidden flex flex-col transform transition-all duration-300">
        
        {/* Header decoration */}
        <div className="px-6 py-4 border-b border-[#c3c6d7]/20 bg-surface-container-low flex justify-between items-center bg-zinc-50">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <FilePlus className="w-5 h-5" />
            </span>
            <span className="font-extrabold text-sm text-on-surface">Buat Test Case Baru</span>
          </div>
          <button 
            id="close-modal-x"
            onClick={onClose}
            className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal form */}
        <form onSubmit={handleFormSubmit} className="p-6 space-y-4 flex-1">
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center gap-2">
              <AlertCircle className="w-4.5 h-4.5 text-error flex-shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Test Case ID */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Test Case ID</label>
            <input 
              id="modal-tc-id"
              type="text" 
              value={tcId}
              onChange={(e) => setTcId(e.target.value)}
              className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/60 rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-primary font-bold text-primary font-mono"
            />
          </div>

          {/* Module pick */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Modul</label>
            <select 
              id="modal-tc-module"
              value={module}
              onChange={(e) => setModule(e.target.value)}
              className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary font-medium text-on-surface"
            >
              <option value="Autentikasi Core">Autentikasi Core (Login)</option>
              <option value="Kalkulator Diskon">Kalkulator Diskon</option>
              <option value="Evaluasi Nilai">Evaluasi Nilai (Grade)</option>
              <option value="Data Ingestion Core">Data Ingestion Core</option>
              <option value="Sinkronisasi Gateway">Sinkronisasi Gateway</option>
              <option value="Security System Validator">Security System Validator</option>
            </select>
          </div>

          {/* Input payload block */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Input Parameter</label>
            <input 
              id="modal-tc-input"
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='e.g. {"token": "some-token"}'
              className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-primary font-mono text-zinc-800"
            />
          </div>

          {/* Expected Output */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Expected Output (Ekspektasi)</label>
            <input 
              id="modal-tc-expected"
              type="text" 
              value={expected}
              onChange={(e) => setExpected(e.target.value)}
              placeholder="e.g. HTTP 200 OK"
              className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
            />
          </div>

          {/* Actual Output */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Actual Output (Hasil Aktual)</label>
            <input 
              id="modal-tc-actual"
              type="text" 
              value={actual}
              onChange={(e) => setActual(e.target.value)}
              placeholder="e.g. HTTP 200 OK"
              className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
            />
          </div>

          {/* Success Status select */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Status Hasil</label>
            <div className="flex gap-4 pt-1">
              <label className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant cursor-pointer">
                <input 
                  id="modal-tc-status-pass"
                  type="radio" 
                  name="modal-status" 
                  checked={status === "Pass"} 
                  onChange={() => setStatus("Pass")}
                  className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                />
                <span className="text-emerald-700 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-200 font-bold">Pass</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant cursor-pointer">
                <input 
                  id="modal-tc-status-fail"
                  type="radio" 
                  name="modal-status" 
                  checked={status === "Fail"} 
                  onChange={() => setStatus("Fail")}
                  className="rounded text-primary focus:ring-primary w-4.5 h-4.5"
                />
                <span className="text-red-700 px-2 py-0.5 bg-red-50 rounded-full border border-red-200 font-bold">Fail</span>
              </label>
            </div>
          </div>

          {/* Footer buttons row */}
          <div className="flex gap-2 pt-4 border-t border-[#c3c6d7]/15">
            <button 
              id="modal-cancel-btn"
              type="button" 
              onClick={onClose}
              className="flex-1 py-2 bg-surface-container border border-[#c3c6d7]/60 text-on-surface-variant hover:bg-neutral-100 transition-colors text-xs font-semibold rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button 
              id="modal-save-btn"
              type="submit"
              className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan Test</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

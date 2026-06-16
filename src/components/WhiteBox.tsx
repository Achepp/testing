/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Code, 
  HelpCircle, 
  Play, 
  Settings, 
  CheckCircle, 
  BookOpen, 
  Copy, 
  Dices,
  Lightbulb,
  Check
} from "lucide-react";

export default function WhiteBox() {
  // Module 1: Cek Kelulusan States
  const [m1Score, setM1Score] = useState("");
  const [m1Output, setM1Output] = useState<string | null>(null);
  const [m1Complexity, setM1Complexity] = useState("");
  const [m1Paths, setM1Paths] = useState("");
  const [m1Checked, setM1Checked] = useState(false);
  const [m1AnswerState, setM1AnswerState] = useState<"none" | "correct" | "incorrect">("none");

  // Module 2: Penghitungan Bonus States
  const [m2Sales, setM2Sales] = useState("");
  const [m2Years, setM2Years] = useState("");
  const [m2Output, setM2Output] = useState<string | null>(null);
  const [m2Complexity, setM2Complexity] = useState("");
  const [m2Paths, setM2Paths] = useState("");
  const [m2Checked, setM2Checked] = useState(false);
  const [m2AnswerState, setM2AnswerState] = useState<"none" | "correct" | "incorrect">("none");

  // Code Copy feedback
  const [copyFeedback1, setCopyFeedback1] = useState(false);
  const [copyFeedback2, setCopyFeedback2] = useState(false);

  // Trigger copied java code feedback
  const handleCopyCode = (codeNum: number, text: string) => {
    navigator.clipboard.writeText(text);
    if (codeNum === 1) {
      setCopyFeedback1(true);
      setTimeout(() => setCopyFeedback1(false), 2000);
    } else {
      setCopyFeedback2(true);
      setTimeout(() => setCopyFeedback2(false), 2000);
    }
  };

  // Run module 1 logic
  const handleRunM1 = () => {
    if (m1Score.trim() === "") {
      setM1Output("Error: Input required");
      return;
    }
    const scoreVal = parseInt(m1Score, 10);
    if (isNaN(scoreVal)) {
      setM1Output("Error: Invalid number");
      return;
    }

    if (scoreVal >= 70) {
      setM1Output('"Passed"');
    } else {
      setM1Output('"Failed"');
    }
  };

  // Run module 2 logic
  const handleRunM2 = () => {
    if (m2Sales.trim() === "" || m2Years.trim() === "") {
      setM2Output("Error: Both inputs required");
      return;
    }
    const salesVal = parseInt(m2Sales, 10);
    const yearsVal = parseInt(m2Years, 10);

    if (isNaN(salesVal) || isNaN(yearsVal)) {
      setM2Output("Error: Invalid inputs");
      return;
    }

    if (salesVal > 100) {
      if (yearsVal > 5) {
        setM2Output("500");
      } else {
        setM2Output("200");
      }
    } else {
      setM2Output("0");
    }
  };

  // Check student analysis answer of Module 1
  const verifyModule1Analysis = () => {
    // Correct complexity V(G) is 2. (formula is E - N + 2P where P=1, E=4, N=4 nodes: Entry, IfCondition, PassReturn, FailReturn. 4 - 4 + 2 = 2)
    const cleaned = m1Complexity.trim();
    if (cleaned === "2") {
      setM1AnswerState("correct");
    } else {
      setM1AnswerState("incorrect");
    }
    setM1Checked(true);
  };

  // Check student analysis answer of Module 2
  const verifyModule2Analysis = () => {
    // Correct Nested IF complexity V(G) is 3 (2 decision points + 1). (6 edges - 5 nodes + 2 = 3).
    const cleaned = m2Complexity.trim();
    if (cleaned === "3") {
      setM2AnswerState("correct");
    } else {
      setM2AnswerState("incorrect");
    }
    setM2Checked(true);
  };

  const m1CodeText = `public String checkGrade(int score) {
    if (score >= 70) {
        return "Passed";
    } else {
        return "Failed";
    }
}`;

  const m2CodeText = `public int calcBonus(int sales, int years) {
    if (sales > 100) {
        if (years > 5) {
            return 500;
        } else {
            return 200;
        }
    }
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full mb-3 shadow-sm border border-primary/5">
          <BookOpen className="w-3.5 h-3.5" />
          <span className="text-xs font-bold uppercase tracking-wider">Logic Flow Analysis</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">White Box Testing</h2>
        <p className="text-sm text-on-surface-variant mt-1.5 font-medium max-w-4xl">
          Analisis struktur internal kode untuk mengidentifikasi jalur eksekusi independen dan kompleksitas siklomatis. Uji logika kontrol dengan mengamati perubahan output berdasarkan input spesifik.
        </p>
      </div>

      {/* Module 1 Section (Simple IF-ELSE) */}
      <section className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 space-y-4">
        {/* Module Header bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#c3c6d7]/20 pb-3 gap-2">
          <div>
            <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
              <Dices className="w-5 h-5 text-primary" />
              <span>Modul 1: Cek Kelulusan</span>
            </h3>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Struktur seleksi sederhana (IF-ELSE).</p>
          </div>
          <span className="px-3 py-1 bg-surface-container-high rounded-full text-xs font-bold text-[#656d84] border border-[#c3c6d7]/25">
            Complexity: Low
          </span>
        </div>

        {/* Java code compared with analysis layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left panel: Code Snippet Block */}
          <div className="lg:col-span-7 bg-[#1E293B] rounded-xl p-5 flex flex-col relative select-text border border-zinc-700/20">
            <div className="flex items-center justify-between mb-3 text-zinc-400 border-b border-zinc-700/40 pb-2.5">
              <span className="text-xs font-semibold tracking-wider uppercase font-mono text-zinc-300">GradeChecker.java</span>
              <button 
                id="copy-code-1"
                onClick={() => handleCopyCode(1, m1CodeText)}
                className="hover:text-white transition-colors cursor-pointer"
                title="Copy code to clipboard"
              >
                {copyFeedback1 ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            {/* Styled java container */}
            <pre className="font-mono text-xs text-zinc-100 overflow-x-auto flex-1 leading-6 py-2">
              <code>
                <span className="text-pink-400 font-medium">public</span> <span className="text-cyan-400 font-medium">String</span> <span className="text-emerald-400 font-semibold">checkGrade</span>(<span className="text-pink-400 font-medium">int</span> <span className="text-orange-300">score</span>) &#123;{"\n"}
                {"    "}<span className="text-pink-400 font-medium">if</span> (score &gt;= <span className="text-amber-400 font-semibold">70</span>) &#123;{"\n"}
                {"        "}<span className="text-pink-400 font-medium">return</span> <span className="text-emerald-300">"Passed"</span>;{"\n"}
                {"    "}&#125; <span className="text-pink-400 font-medium">else</span> &#123;{"\n"}
                {"        "}<span className="text-pink-400 font-medium">return</span> <span className="text-emerald-300">"Failed"</span>;{"\n"}
                {"    "}&#125;{"\n"}
                &#125;
              </code>
            </pre>
          </div>

          {/* Right panel: Analysis inputs */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            {/* Execution engine box */}
            <div className="bg-surface-container rounded-xl p-4 border border-[#c3c6d7]/30">
              <h4 className="text-xs font-bold text-on-surface flex items-center gap-2 uppercase tracking-wide text-primary">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Execution Engine</span>
              </h4>
              <div className="flex items-end gap-2 mt-3 mb-3">
                <div className="flex-1 flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" htmlFor="m1-input">Input: Score (int)</label>
                  <input 
                    id="m1-input"
                    type="number" 
                    placeholder="e.g. 75" 
                    value={m1Score}
                    onChange={(e) => setM1Score(e.target.value)}
                    className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                  />
                </div>
                <button 
                  id="m1-exec"
                  onClick={handleRunM1}
                  className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center gap-1 cursor-pointer h-9"
                >
                  Execute
                </button>
              </div>

              {/* Engine Output line */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widerAll">Output Result:</span>
                <div 
                  id="m1-output"
                  className={`w-full py-2.5 rounded-lg border flex items-center justify-center text-xs font-mono font-bold transition-all ${
                    m1Output 
                      ? m1Output.includes("Error") 
                        ? "bg-red-50 border-red-200 text-red-600" 
                        : "bg-primary/10 border-primary/20 text-primary" 
                      : "bg-white border-dashed border-[#c3c6d7] text-zinc-400"
                  }`}
                >
                  {m1Output || "Waiting for execution..."}
                </div>
              </div>
            </div>

            {/* Analysis questions verification */}
            <div className="bg-surface-container-low rounded-xl p-4 border border-[#c3c6d7]/20 space-y-3">
              <div className="flex justify-between items-center bg-white/40 p-2 rounded-lg">
                <span className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-orange-500" />
                  <span>Uji Analisis Praktikan</span>
                </span>
                {m1Checked && (
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${m1AnswerState === "correct" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                    {m1AnswerState === "correct" ? "Correct V(G)" : "Incorrect V(G)"}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-on-surface-variant flex items-center gap-1 uppercase tracking-wider">
                  <span>Cyclomatic Complexity (V(G))</span>
                </label>
                <input 
                  id="m1-complexity"
                  type="text" 
                  value={m1Complexity}
                  onChange={(e) => setM1Complexity(e.target.value)}
                  placeholder="Hitung V(G) = E - N + 2P"
                  className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-on-surface-variant flex items-center gap-1 uppercase tracking-wider">
                  <span>Independent Paths (Jalur Independen)</span>
                </label>
                <textarea 
                  id="m1-paths"
                  value={m1Paths}
                  onChange={(e) => setM1Paths(e.target.value)}
                  placeholder="Tuliskan path yang teridentifikasi (misal: 1-2-3, 1-4-5)"
                  className="w-full h-16 bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none font-mono"
                ></textarea>
              </div>

              <button 
                id="m1-verify-btn"
                onClick={verifyModule1Analysis}
                className="w-full py-2 bg-[#4d556b] hover:bg-[#3f465c] text-white text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <span>Verify Answers</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Module 2 Section (Nested IF) */}
      <section className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 space-y-4">
        {/* Module Header bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#c3c6d7]/20 pb-3 gap-2">
          <div>
            <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              <span>Modul 2: Penghitungan Bonus</span>
            </h3>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Struktur logika kompleks (Nested IF).</p>
          </div>
          <span className="px-3 py-1 bg-surface-container-high rounded-full text-xs font-bold text-error border border-red-100">
            Complexity: Medium
          </span>
        </div>

        {/* Java code compared with analysis layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left panel: Code Snippet Block */}
          <div className="lg:col-span-7 bg-[#1E293B] rounded-xl p-5 flex flex-col relative select-text border border-zinc-700/20">
            <div className="flex items-center justify-between mb-3 text-zinc-400 border-b border-zinc-700/40 pb-2.5">
              <span className="text-xs font-semibold tracking-wider uppercase font-mono text-zinc-300">BonusCalculator.java</span>
              <button 
                id="copy-code-2"
                onClick={() => handleCopyCode(2, m2CodeText)}
                className="hover:text-white transition-colors cursor-pointer"
                title="Copy code to clipboard"
              >
                {copyFeedback2 ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            {/* Styled java container */}
            <pre className="font-mono text-xs text-zinc-100 overflow-x-auto flex-1 leading-6 py-2">
              <code>
                <span className="text-pink-400 font-medium font-semibold">public int</span> <span className="text-emerald-400 font-semibold text-bold">calcBonus</span>(<span className="text-pink-400 font-medium font-semibold">int</span> <span className="text-orange-300">sales</span>, <span className="text-pink-400 font-medium font-semibold">int</span> <span className="text-orange-300">years</span>) &#123;{"\n"}
                {"    "}<span className="text-pink-400 font-medium font-semibold">if</span> (sales &gt; <span className="text-amber-400 font-semibold">100</span>) &#123;{"\n"}
                {"        "}<span className="text-pink-400 font-medium font-semibold">if</span> (years &gt; <span className="text-amber-400 font-semibold">5</span>) &#123;{"\n"}
                {"            "}<span className="text-pink-400 font-medium font-semibold">return</span> <span className="text-amber-400 font-semibold">500</span>;{"\n"}
                {"        "}&#125; <span className="text-pink-400 font-medium font-semibold">else</span> &#123;{"\n"}
                {"            "}<span className="text-pink-400 font-medium font-semibold">return</span> <span className="text-amber-400 font-semibold">200</span>;{"\n"}
                {"        "}&#125;{"\n"}
                {"    "}&#125;{"\n"}
                {"    "}<span className="text-pink-400 font-medium font-semibold">return</span> <span className="text-amber-400">0</span>;{"\n"}
                &#125;
              </code>
            </pre>
          </div>

          {/* Right panel: Analysis inputs */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            {/* Execution engine box */}
            <div className="bg-surface-container rounded-xl p-4 border border-[#c3c6d7]/30">
              <h4 className="text-xs font-bold text-on-surface flex items-center gap-2 uppercase tracking-wide text-primary">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Execution Engine</span>
              </h4>
              <div className="grid grid-cols-2 gap-3 mt-3 mb-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" htmlFor="m2-sales">Input: Sales (int)</label>
                  <input 
                    id="m2-sales"
                    type="number" 
                    placeholder="e.g. 150" 
                    value={m2Sales}
                    onChange={(e) => setM2Sales(e.target.value)}
                    className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider" htmlFor="m2-years">Input: Years (int)</label>
                  <input 
                    id="m2-years"
                    type="number" 
                    placeholder="e.g. 6" 
                    value={m2Years}
                    onChange={(e) => setM2Years(e.target.value)}
                    className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                  />
                </div>
              </div>

              <button 
                id="m2-exec"
                onClick={handleRunM2}
                className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer mb-3 h-9"
              >
                Execute Logic
              </button>

              {/* Engine Output line */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Returned Value:</span>
                <div 
                  id="m2-output"
                  className={`w-full py-2.5 rounded-lg border flex items-center justify-center text-xs font-mono font-bold transition-all ${
                    m2Output 
                      ? m2Output.includes("Error") 
                        ? "bg-red-50 border-red-200 text-red-600" 
                        : "bg-emerald-50 border-emerald-200 text-[#4d556b]" 
                      : "bg-white border-dashed border-[#c3c6d7] text-zinc-400"
                  }`}
                >
                  {m2Output || "Waiting for execution..."}
                </div>
              </div>
            </div>

            {/* Analysis questions verification */}
            <div className="bg-surface-container-low rounded-xl p-4 border border-[#c3c6d7]/20 space-y-3">
              <div className="flex justify-between items-center bg-white/40 p-2 rounded-lg">
                <span className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-orange-500" />
                  <span>Uji Analisis Praktikan</span>
                </span>
                {m2Checked && (
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${m2AnswerState === "correct" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                    {m2AnswerState === "correct" ? "Correct V(G)" : "Incorrect V(G)"}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-on-surface-variant flex items-center gap-1 uppercase tracking-wider">
                  <span>Cyclomatic Complexity (V(G))</span>
                </label>
                <input 
                  id="m2-complexity"
                  type="text" 
                  value={m2Complexity}
                  onChange={(e) => setM2Complexity(e.target.value)}
                  placeholder="Hitung V(G) untuk Nested IF"
                  className="w-full bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-on-surface-variant flex items-center gap-1 uppercase tracking-wider">
                  <span>Independent Paths (Jalur Independen)</span>
                </label>
                <textarea 
                  id="m2-paths"
                  value={m2Paths}
                  onChange={(e) => setM2Paths(e.target.value)}
                  placeholder="Uraikan semua jalur independen yang mungkin dilalui"
                  className="w-full h-16 bg-white border border-[#c3c6d7]/60 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none font-mono"
                ></textarea>
              </div>

              <button 
                id="m2-verify-btn"
                onClick={verifyModule2Analysis}
                className="w-full py-2 bg-[#4d556b] hover:bg-[#3f465c] text-white text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <span>Verify Answers</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

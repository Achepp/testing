/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  LogIn, 
  Calculator, 
  School, 
  Bug, 
  Terminal, 
  Play, 
  AlertTriangle, 
  RefreshCw
} from "lucide-react";
import { TestCase } from "../types";

interface BlackBoxProps {
  onAddTestCase: (testCase: TestCase) => void;
  activeModuleTab?: number; // Optional prop to auto-select tab from parent
}

export default function BlackBox({ onAddTestCase, activeModuleTab = 0 }: BlackBoxProps) {
  // Tabs: 0 -> Login, 1 -> Discount, 2 -> Grade
  const [activeTab, setActiveTab] = useState<number>(activeModuleTab);

  // States for Login Simulation
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123");
  const [loginOutput, setLoginOutput] = useState<string | null>(null);
  const [loginStatus, setLoginStatus] = useState<"ready" | "busy" | "done">("ready");
  const [loginWarn, setLoginWarn] = useState(false);

  // States for Discount Simulation
  const [basePrice, setBasePrice] = useState("100000");
  const [discountPercent, setDiscountPercent] = useState("150");
  const [discountOutput, setDiscountOutput] = useState<string | null>(null);
  const [discountStatus, setDiscountStatus] = useState<"ready" | "busy" | "done">("ready");
  const [discountWarn, setDiscountWarn] = useState(false);

  // States for Student Grade Simulation
  const [gradeTugas, setGradeTugas] = useState("95");
  const [gradeUts, setGradeUts] = useState("110");
  const [gradeUas, setGradeUas] = useState("85");
  const [gradeOutput, setGradeOutput] = useState<string | null>(null);
  const [gradeStatus, setGradeStatus] = useState<"ready" | "busy" | "done">("ready");
  const [gradeWarn, setGradeWarn] = useState(false);

  // Generate unique TC ID
  const generateId = (prefix: string) => {
    return `${prefix}-${Math.floor(100 + Math.random() * 900)}`;
  };

  // Run Login Test
  const triggerLoginTest = () => {
    setLoginStatus("busy");
    setLoginOutput("Initiating POST request to /api/auth/login...");
    
    setTimeout(() => {
      const tcId = generateId("TC-AUTH");
      let outputLines = `[ACTION] POST /api/auth/login\n`;
      outputLines += `[PAYLOAD] { "username": "${username}", "password": "${"*".repeat(password.length)}" }\n`;
      outputLines += `[STATUS] HTTP 200 OK\n`;
      outputLines += `[RESPONSE] Authentication Successful. Session token generated successfully.`;

      const isUnsafe = password.length < 6;
      setLoginWarn(isUnsafe);
      setLoginStatus("done");
      setLoginOutput(outputLines);

      // Save to Reports list
      onAddTestCase({
        id: tcId,
        module: "Autentikasi Core",
        input: `{"usr":"${username}", "pwd":"${"*".repeat(password.length)}"}`,
        expected: "HTTP 400 Bad Request (Length requirement)",
        actual: "HTTP 200 OK (Unsafe Acceptance)",
        status: isUnsafe ? "Fail" : "Pass",
        timestamp: new Date().toLocaleTimeString("id-ID")
      });
    }, 450);
  };

  // Run Discount Calculation Test
  const triggerDiscountTest = () => {
    setDiscountStatus("busy");
    setDiscountOutput("Invoking local library: DiscountCalculator.calculate()...");

    setTimeout(() => {
      const priceVal = parseFloat(basePrice) || 0;
      const percentVal = parseFloat(discountPercent) || 0;
      
      const deduction = priceVal * (percentVal / 100);
      const finalPrice = priceVal - deduction;

      const tcId = generateId("TC-DISC");
      let outputLines = `[ACTION] Calculate Discount\n`;
      outputLines += `[BASE PRICE] Rp ${priceVal.toLocaleString("id-ID")}\n`;
      outputLines += `[PERCENTAGE] ${percentVal}%\n`;
      outputLines += `[DEDUCTION] Rp ${deduction.toLocaleString("id-ID")}\n`;
      outputLines += `[FINAL PRICE] Rp ${finalPrice.toLocaleString("id-ID")}`;

      const isNegative = finalPrice < 0;
      setDiscountWarn(isNegative);
      setDiscountOutput(outputLines);
      setDiscountStatus("done");

      // Save to Reports list
      onAddTestCase({
        id: tcId,
        module: "Kalkulator Diskon",
        input: `base=${priceVal}, discount=${percentVal}%`,
        expected: `Rp ${Math.max(0, finalPrice).toLocaleString()}`,
        actual: `Rp ${finalPrice.toLocaleString()}`,
        status: isNegative ? "Fail" : "Pass",
        timestamp: new Date().toLocaleTimeString("id-ID")
      });
    }, 450);
  };

  // Run Student Grade Test
  const triggerGradeTest = () => {
    setGradeStatus("busy");
    setGradeOutput("Executing evaluation criteria engine...");

    setTimeout(() => {
      const tgs = parseFloat(gradeTugas) || 0;
      const uts = parseFloat(gradeUts) || 0;
      const uas = parseFloat(gradeUas) || 0;

      // Formula: 30% Tugas, 30% UTS, 40% UAS
      const rawScore = (tgs * 0.3) + (uts * 0.3) + (uas * 0.4);
      let grade = "E";
      let errorDetected = false;

      if (rawScore > 100) {
        grade = "INVALID (Out of Bounds)";
        errorDetected = true;
      } else {
        if (rawScore >= 80) grade = "A";
        else if (rawScore >= 70) grade = "B";
        else if (rawScore >= 60) grade = "C";
        else if (rawScore >= 50) grade = "D";
      }

      const tcId = generateId("TC-GRADE");
      let outputLines = `[ACTION] Evaluate Student Grade\n`;
      outputLines += `[COMPONENTS] Tugas: ${tgs}, UTS: ${uts}, UAS: ${uas}\n`;
      outputLines += `[RAW SCORE] ${rawScore.toFixed(2)}%\n`;
      outputLines += `[FINAL GRADE] ${grade}`;

      setGradeWarn(errorDetected);
      setGradeOutput(outputLines);
      setGradeStatus("done");

      // Save to Reports
      onAddTestCase({
        id: tcId,
        module: "Evaluasi Nilai",
        input: `tgs=${tgs}, uts=${uts}, uas=${uas}`,
        expected: errorDetected ? "HTTP 400 Out of Bounds Error" : `Grade: ${grade}`,
        actual: `Raw=${rawScore.toFixed(1)}%, Grade=${grade}`,
        status: errorDetected ? "Fail" : "Pass",
        timestamp: new Date().toLocaleTimeString("id-ID")
      });
    }, 450);
  };

  // Helper reset functions
  const resetLogin = () => {
    setUsername("admin");
    setPassword("123");
    setLoginOutput(null);
    setLoginStatus("ready");
    setLoginWarn(false);
  };

  const resetDiscount = () => {
    setBasePrice("100000");
    setDiscountPercent("150");
    setDiscountOutput(null);
    setDiscountStatus("ready");
    setDiscountWarn(false);
  };

  const resetGrade = () => {
    setGradeTugas("95");
    setGradeUts("110");
    setGradeUas("85");
    setGradeOutput(null);
    setGradeStatus("ready");
    setGradeWarn(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Title & Back Story */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Black Box Execution</h2>
        <p className="text-sm text-on-surface-variant mt-1 font-medium max-w-4xl">
          Execute functional tests against simulated endpoints. Observe outputs to identify edge cases and boundary failures.
        </p>
      </div>

      {/* Module Tabs Indicator */}
      <div className="flex gap-1 border-b border-[#c3c6d7]/30 overflow-x-auto pb-0.5" id="module-tabs">
        <button 
          onClick={() => { setActiveTab(0); }}
          className={`px-5 py-3 font-semibold text-xs transition-all whitespace-nowrap border-b-2 cursor-pointer ${
            activeTab === 0 
              ? "text-primary border-primary font-bold" 
              : "text-on-surface-variant hover:text-primary border-transparent"
          }`}
        >
          Login Modul
        </button>
        <button 
          onClick={() => { setActiveTab(1); }}
          className={`px-5 py-3 font-semibold text-xs transition-all whitespace-nowrap border-b-2 cursor-pointer ${
            activeTab === 1 
              ? "text-primary border-primary font-bold"
              : "text-on-surface-variant hover:text-primary border-transparent"
          }`}
        >
          Kalkulator Diskon
        </button>
        <button 
          onClick={() => { setActiveTab(2); }}
          className={`px-5 py-3 font-semibold text-xs transition-all whitespace-nowrap border-b-2 cursor-pointer ${
            activeTab === 2 
              ? "text-primary border-primary font-bold"
              : "text-on-surface-variant hover:text-primary border-transparent"
          }`}
        >
          Penilaian Mahasiswa
        </button>
      </div>

      {/* Interactive Tabs Layout Grid */}
      {activeTab === 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in" id="module-login">
          {/* Left Side: Test Executor Inputs */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 flex flex-col justify-between">
            <div className="space-y-4 flex-1">
              {/* Header and indicator */}
              <div className="flex items-center gap-2 mb-4 border-b border-[#c3c6d7]/20 pb-3">
                <LogIn className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-on-surface">Authentication Test</h3>
              </div>

              {/* Username Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Username</label>
                <input 
                  id="login-user"
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface font-medium"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Password</label>
                <input 
                  id="login-pass"
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                />
              </div>
            </div>

            {/* Run Actions and Reset */}
            <div className="mt-8 pt-4 border-t border-[#c3c6d7]/20 flex gap-2">
              <button 
                id="login-reset-btn"
                onClick={resetLogin}
                className="p-2.5 bg-surface-container border border-[#c3c6d7]/60 text-on-surface-variant rounded-lg hover:text-primary hover:bg-white transition-colors cursor-pointer"
                title="Reset simulation parameters"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button 
                id="login-test-btn"
                onClick={triggerLoginTest}
                disabled={loginStatus === "busy"}
                className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Test Login</span>
              </button>
            </div>
          </div>

          {/* Right Side: Output Visual Console / Bug Report */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-on-surface-variant" />
                  <span>Hasil Output</span>
                </h4>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high font-semibold text-xs">
                  <span className={`w-2 h-2 rounded-full ${loginStatus === "busy" ? "bg-orange-500 animate-pulse" : loginStatus === "done" ? "bg-primary" : "bg-zinc-400"}`}></span>
                  <span className="text-on-surface-variant capitalize">{loginStatus === "busy" ? "executing" : loginStatus === "done" ? "done" : "ready"}</span>
                </div>
              </div>

              {/* Console Code Terminal Block */}
              <div className="bg-[#1E293B] rounded-lg p-5 flex-1 min-h-[160px] text-xs font-mono text-zinc-100 leading-relaxed border border-zinc-700/30 overflow-y-auto">
                {loginOutput ? (
                  <div className="space-y-1.5 whitespace-pre-wrap select-all">
                    {loginOutput.split("\n").map((line, i) => {
                      if (line.startsWith("[ACTION]")) return <div key={i} className="text-primary-fixed-dim font-bold">{line}</div>;
                      if (line.startsWith("[PAYLOAD]")) return <div key={i} className="text-zinc-400">{line}</div>;
                      if (line.startsWith("[STATUS]")) return <div key={i} className="text-[#b4c5ff] font-semibold">{line}</div>;
                      return <div key={i}>{line}</div>;
                    })}
                    {loginWarn && (
                      <div className="mt-4 p-3 bg-red-950/40 border border-[#ba1a1a]/50 text-[#ffdad6] rounded-md text-xs font-sans flex items-start gap-2 animate-pulse">
                        <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>⚠️ WARNING: Password length ({password.length}) is below standard security threshold (6 characters), but the endpoint successfully authenticated. Secure database validations are missing.</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-zinc-500 italic select-none">Awaiting simulated execution...</span>
                )}
              </div>
            </div>

            {/* Practical Bug Note */}
            <div className="bg-red-50/70 border border-red-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-full bg-[#ffdad6] flex items-center justify-center text-error flex-shrink-0">
                <Bug className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs">
                <p className="font-bold text-on-surface">Catatan Bug Praktikum (Boundary Check):</p>
                <p className="text-on-surface-variant leading-relaxed">
                  Sistem menerima password dengan panjang &lt; 6 karakter tanpa validasi keamanan yang memadai. Cobalah menguji input dengan parameter password super singkat untuk memicu peringatan audit.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 1 && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in" id="module-discount">
          {/* Left Input Panel */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 flex flex-col justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2 mb-4 border-b border-[#c3c6d7]/20 pb-3">
                <Calculator className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-on-surface">Kalkulator Diskon</h3>
              </div>

              {/* Base price (Harga Awal) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Harga Awal (Rp)</label>
                <input 
                  id="disc-price"
                  type="number" 
                  value={basePrice}
                  onChange={(e) => setBasePrice(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface font-medium"
                />
              </div>

              {/* Discount Percentage */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Persentase Diskon (%)</label>
                <input 
                  id="disc-percent"
                  type="number" 
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface font-semibold"
                />
              </div>
            </div>

            {/* Trigger actions */}
            <div className="mt-8 pt-4 border-t border-[#c3c6d7]/20 flex gap-2">
              <button 
                id="disc-reset-btn"
                onClick={resetDiscount}
                className="p-2.5 bg-surface-container border border-[#c3c6d7]/60 text-on-surface-variant rounded-lg hover:text-primary hover:bg-white transition-colors cursor-pointer"
                title="Reset simulation"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button 
                id="disc-test-btn"
                onClick={triggerDiscountTest}
                disabled={discountStatus === "busy"}
                className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Hitung</span>
              </button>
            </div>
          </div>

          {/* Right Output Terminal & Bug block */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-on-surface-variant" />
                  <span>Hasil Output</span>
                </h4>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high font-semibold text-xs">
                  <span className={`w-2 h-2 rounded-full ${discountStatus === "busy" ? "bg-orange-500 animate-pulse" : discountStatus === "done" ? "bg-primary" : "bg-zinc-400"}`}></span>
                  <span className="text-on-surface-variant capitalize">{discountStatus === "busy" ? "calculating" : discountStatus === "done" ? "done" : "ready"}</span>
                </div>
              </div>

              {/* Console logs output */}
              <div className="bg-[#1E293B] rounded-lg p-5 flex-1 min-h-[160px] text-xs font-mono text-zinc-100 leading-relaxed border border-zinc-700/30 overflow-y-auto">
                {discountOutput ? (
                  <div className="space-y-1.5 whitespace-pre-wrap select-all">
                    {discountOutput.split("\n").map((line, i) => {
                      if (line.includes("Rp -")) return <div key={i} className="text-rose-400 font-bold">{line}</div>;
                      return <div key={i}>{line}</div>;
                    })}
                    {discountWarn && (
                      <div className="mt-4 p-3 bg-red-950/40 border border-[#ba1a1a]/50 text-[#ffdad6] rounded-md text-xs font-sans flex items-start gap-2 animate-bounce">
                        <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                        <span>⚠️ CRITICAL LOGICAL ERROR: Final price falls into the negative region. Since there is no maximum bounds constraint on the inputs, the system literally owes credit to the client (System Debt vulnerability).</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-zinc-500 italic select-none">Awaiting simulated calculation...</span>
                )}
              </div>
            </div>

            {/* Bug description card */}
            <div className="bg-red-50/70 border border-red-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-full bg-[#ffdad6] flex items-center justify-center text-error flex-shrink-0">
                <Bug className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs">
                <p className="font-bold text-on-surface">Catatan Bug Praktikum (Logic Leak):</p>
                <p className="text-on-surface-variant leading-relaxed">
                  Input persentase tidak dibatasi maksimal 100%. Memasukkan nilai &gt; 100% (e.g. 150%) menghasilkan harga akhir negatif. Sistem secara logis mentransfer dana kembali ke pelanggan daripada menolak parameter input tersebut.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 2 && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in" id="module-grade">
          {/* Left Row Inputs */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 flex flex-col justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2 mb-4 border-b border-[#c3c6d7]/20 pb-3">
                <School className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-on-surface">Evaluasi Nilai</h3>
              </div>

              {/* Grid with 3 Input components for Tugas, UTS, UAS */}
              <div className="grid grid-cols-3 gap-3">
                {/* Tugas */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Tugas</label>
                  <input 
                    id="grade-tugas"
                    type="number" 
                    value={gradeTugas}
                    onChange={(e) => setGradeTugas(e.target.value)}
                    className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                  />
                </div>

                {/* UTS */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">UTS</label>
                  <input 
                    id="grade-uts"
                    type="number" 
                    value={gradeUts}
                    onChange={(e) => setGradeUts(e.target.value)}
                    className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                  />
                </div>

                {/* UAS */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">UAS</label>
                  <input 
                    id="grade-uas"
                    type="number" 
                    value={gradeUas}
                    onChange={(e) => setGradeUas(e.target.value)}
                    className="w-full bg-[#f1f5f9] border border-[#c3c6d7]/70 rounded-lg px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                  />
                </div>
              </div>

              <p className="text-[11px] text-on-surface-variant font-medium bg-surface-container p-2.5 rounded-lg border border-[#c3c6d7]/10">
                Formula Bobot Penilaian: <strong>Tugas 30%, UTS 30%, UAS 40%</strong>. Nilai validasi normal seharusnya berada di rentang <strong>0 - 100</strong>.
              </p>
            </div>

            {/* Trigger Actions */}
            <div className="mt-8 pt-4 border-t border-[#c3c6d7]/20 flex gap-2">
              <button 
                id="grade-reset-btn"
                onClick={resetGrade}
                className="p-2.5 bg-surface-container border border-[#c3c6d7]/60 text-on-surface-variant rounded-lg hover:text-primary hover:bg-white transition-colors cursor-pointer"
                title="Reset parameter"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button 
                id="grade-test-btn"
                onClick={triggerGradeTest}
                disabled={gradeStatus === "busy"}
                className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Cek Grade</span>
              </button>
            </div>
          </div>

          {/* Right Console Output Container */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c3c6d7]/30 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-on-surface-variant" />
                  <span>Hasil Output</span>
                </h4>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high font-semibold text-xs">
                  <span className={`w-2 h-2 rounded-full ${gradeStatus === "busy" ? "bg-orange-500 animate-pulse" : gradeStatus === "done" ? "bg-primary" : "bg-zinc-400"}`}></span>
                  <span className="text-on-surface-variant capitalize">{gradeStatus === "busy" ? "checking" : gradeStatus === "done" ? "done" : "ready"}</span>
                </div>
              </div>

              {/* Console log box */}
              <div className="bg-[#1E293B] rounded-lg p-5 flex-1 min-h-[160px] text-xs font-mono text-zinc-100 leading-relaxed border border-zinc-700/30 overflow-y-auto">
                {gradeOutput ? (
                  <div className="space-y-1.5 whitespace-pre-wrap select-all">
                    {gradeOutput.split("\n").map((line, i) => {
                      if (line.includes("INVALID")) return <span key={i} className="text-red-400 font-extrabold">{line}</span>;
                      return <div key={i}>{line}</div>;
                    })}
                    {gradeWarn && (
                      <div className="mt-4 p-3 bg-red-950/40 border border-[#ba1a1a]/50 text-[#ffdad6] rounded-md text-xs font-sans flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5 animate-bounce" />
                        <span>⚠️ INPUT ERROR CHECK FAILED: The final score is computed as above 100%. The UI accepts values higher than the theoretical max of 100 on individual components (UTS UTS component entered = {gradeUts}).</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-zinc-500 italic select-none">Awaiting simulated criteria test...</span>
                )}
              </div>
            </div>

            {/* Bug details card */}
            <div className="bg-red-50/70 border border-red-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-full bg-[#ffdad6] flex items-center justify-center text-error flex-shrink-0">
                <Bug className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs">
                <p className="font-bold text-on-surface">Catatan Bug Praktikum (Range Boundary Failure):</p>
                <p className="text-on-surface-variant leading-relaxed">
                  Sistem menerima nilai per komponen lebih dari 100. Kalkulasi pecahan akhir bobot dapat menghasilkan total nilai melebihi batas 100% dan memicu status nilai "S" atau grade "INVALID" yang tidak tertangkap oleh compiler.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

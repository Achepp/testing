/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Calendar, 
  School, 
  Library, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp, 
  ChevronDown,
  LogIn,
  Calculator,
  Award,
  CirclePlay,
  Layers,
  Sparkles
} from "lucide-react";
import { TestCase } from "../types";

interface DashboardProps {
  testCases: TestCase[];
  onNavigateToModule: (screen: "blackbox" | "whitebox", index: number) => void;
}

export default function Dashboard({ testCases, onNavigateToModule }: DashboardProps) {
  // Let's compute statistics dynamically based on testCases in state
  const totalCases = testCases.length;
  const passedCases = testCases.filter((tc) => tc.status === "Pass").length;
  const failedCases = testCases.filter((tc) => tc.status === "Fail").length;
  // Let's simulate some mock pending cases for educational visual completion
  const pendingCases = 221;
  const grandTotal = totalCases + pendingCases;
  
  // Calculate pass percentage
  const passRate = totalCases > 0 ? Math.round((passedCases / totalCases) * 100) : 0;

  // Render donut chart dynamically with SVG
  // Segment details for svg drawing
  const passedPercentage = 65;
  const failedPercentage = 20;
  const pendingPercentage = 15;

  // Standard weekly volumes from the mockup design
  const [weeklyData] = useState([
    { day: "Sen", value: 40 },
    { day: "Sel", value: 65 },
    { day: "Rab", value: 30 },
    { day: "Kam", value: 85, active: true },
    { day: "Jum", value: 50 },
    { day: "Sab", value: 20 },
    { day: "Min", value: 10 },
  ]);

  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Today's formatted date
  const todayDate = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Panel */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Overview</h2>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">Platform edukasi praktik pengujian perangkat lunak.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-on-surface-variant bg-white border border-[#c3c6d7]/30 rounded-full px-4 py-2 shadow-sm">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold">{todayDate}</span>
        </div>
      </div>

      {/* Welcome Banner Card (Bento Style) */}
      <section className="bg-white rounded-xl shadow-sm border border-[#c3c6d7]/20 overflow-hidden relative isolate">
        {/* Soft grid/lab glowing overlay background pattern to mimic the mockup perfectly */}
        <div className="absolute inset-0 z-[-1] opacity-5 bg-[linear-gradient(to_right,#004ac6_1px,transparent_1px),linear-gradient(to_bottom,#004ac6_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute -right-24 -top-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -left-24 -bottom-24 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>

        <div className="p-6 md:p-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full font-semibold text-xs tracking-wide">
            <School className="w-3.5 h-3.5" />
            <span>Edukasi Interaktif</span>
          </div>

          <h3 className="text-2xl font-bold text-on-surface">Selamat Datang di TestingLab</h3>
          
          <p className="text-sm leading-relaxed text-on-surface-variant max-w-3xl">
            Aplikasi ini dirancang untuk memberikan pengalaman praktis dalam memahami dan mengeksekusi teknik <strong>White Box</strong> dan <strong>Black Box Testing</strong>. Pilih modul di bawah ini untuk memulai simulasi pengujian Anda.
          </p>

          {/* Quick-links Module Pills */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-bold text-on-surface-variant/80 tracking-wider uppercase">Akses Cepat Modul Praktikum:</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {/* Black box components */}
              <button 
                id="quick-link-login"
                onClick={() => onNavigateToModule("blackbox", 0)}
                className="px-4 py-1.5 bg-surface-container-low hover:bg-[#2563eb]/10 hover:text-primary border border-[#c3c6d7]/40 rounded-full text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-primary" />
                <span>Login Modul</span>
              </button>

              <button 
                id="quick-link-calculator"
                onClick={() => onNavigateToModule("blackbox", 1)}
                className="px-4 py-1.5 bg-surface-container-low hover:bg-[#2563eb]/10 hover:text-primary border border-[#c3c6d7]/40 rounded-full text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5 text-primary" />
                <span>Kalkulator Diskon</span>
              </button>

              <button 
                id="quick-link-grade"
                onClick={() => onNavigateToModule("blackbox", 2)}
                className="px-4 py-1.5 bg-surface-container-low hover:bg-[#2563eb]/10 hover:text-primary border border-[#c3c6d7]/40 rounded-full text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Award className="w-3.5 h-3.5 text-primary" />
                <span>Penilaian Mahasiswa</span>
              </button>

              {/* White Box components */}
              <button 
                id="quick-link-kelulusan"
                onClick={() => onNavigateToModule("whitebox", 0)}
                className="px-4 py-1.5 bg-surface-container-low hover:bg-primary/10 hover:text-primary border border-[#c3c6d7]/40 rounded-full text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-primary" />
                <span>Kelulusan Score</span>
              </button>

              <button 
                id="quick-link-bonus"
                onClick={() => onNavigateToModule("whitebox", 1)}
                className="px-4 py-1.5 bg-surface-container-low hover:bg-primary/10 hover:text-primary border border-[#c3c6d7]/40 rounded-full text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Penghitungan Bonus</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Test Cases */}
        <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-primary flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-5 group-hover:scale-110 transition-transform">
            <Library className="w-24 h-24 text-primary" />
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <Library className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Total Test Cases</p>
            <p className="text-2xl font-bold text-on-surface mt-1">{totalCases.toLocaleString()}</p>
          </div>
        </div>

        {/* Passed Box */}
        <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-primary flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-5 group-hover:scale-110 transition-transform">
            <CheckCircle className="w-24 h-24 text-primary" />
          </div>
          <div className="w-12 h-12 rounded-full bg-[#dae2fd] flex items-center justify-center text-primary flex-shrink-0">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Passed Cases</p>
            <p className="text-2xl font-bold text-on-surface mt-1">{passedCases.toLocaleString()}</p>
          </div>
        </div>

        {/* Failed Box */}
        <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-error flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-5 group-hover:scale-110 transition-transform">
            <XCircle className="w-24 h-24 text-error" />
          </div>
          <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-error flex-shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Failed Cases</p>
            <p className="text-2xl font-bold text-error mt-1">{failedCases.toLocaleString()}</p>
          </div>
        </div>

        {/* Pending Review Box */}
        <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#737686] flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-5 group-hover:scale-110 transition-transform">
            <Clock className="w-24 h-24 text-on-surface-variant" />
          </div>
          <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant flex-shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Pending Review</p>
            <p className="text-2xl font-bold text-on-surface mt-1">{pendingCases.toLocaleString()}</p>
          </div>
        </div>
      </section>

      {/* Data Visualizations Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart: Status Kelulusan */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:col-span-1 border border-[#c3c6d7]/30 flex flex-col justify-between">
          <h3 className="text-lg font-bold text-on-surface mb-4">Status Kelulusan</h3>
          
          <div className="flex-1 flex flex-col items-center justify-center my-2">
            <div className="relative w-44 h-44 flex items-center justify-center">
              {/* Complex circular conic-gradient visual resembling mockup EXACTLY without custom canvas/libraries */}
              <div 
                className="absolute inset-0 rounded-full shadow-inner transition-transform duration-500 hover:scale-105"
                style={{
                  background: `conic-gradient(
                    #004ac6 0% ${passedPercentage}%, 
                    #ba1a1a ${passedPercentage}% ${passedPercentage + failedPercentage}%, 
                    #656d84 ${passedPercentage + failedPercentage}% 100%
                  )`
                }}
              ></div>
              
              {/* Inner Circle for Donut Effect */}
              <div className="w-30 h-30 bg-white rounded-full flex flex-col items-center justify-center shadow-lg z-10">
                <span className="text-3xl font-extrabold text-primary">{passRate}%</span>
                <span className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase mt-0.5">Passed</span>
              </div>
            </div>

            {/* Legend section */}
            <div className="mt-6 w-full space-y-2.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="w-3.5 h-3.5 rounded bg-primary shadow-sm border border-black/10"></span>
                  <span>Passed</span>
                </div>
                <span className="text-on-surface">{passedPercentage}%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="w-3.5 h-3.5 rounded bg-[#ba1a1a] shadow-sm border border-black/10"></span>
                  <span>Failed</span>
                </div>
                <span className="text-on-surface">{failedPercentage}%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="w-3.5 h-3.5 rounded bg-[#656d84] shadow-sm border border-black/10"></span>
                  <span>Pending</span>
                </div>
                <span className="text-on-surface">{pendingPercentage}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart: Weekly Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:col-span-2 border border-[#c3c6d7]/30 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-on-surface">Aktivitas Mingguan</h3>
            <button 
              id="weekly-activity-filter"
              className="text-primary bg-surface-container hover:bg-surface-container-high px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors border border-[#c3c6d7]/20"
            >
              <span>Minggu Ini</span> 
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive Responsive Simulated Bars */}
          <div className="flex-1 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-surface-container-highest/60 h-48">
            {weeklyData.map((data, index) => {
              const heightStyle = `${data.value}%`;
              const isHovered = hoveredBar === index;
              return (
                <div 
                  key={data.day} 
                  className="flex flex-col items-center gap-2 flex-1 group relative cursor-pointer"
                  onMouseEnter={() => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {/* Dynamic Tooltip on Hover */}
                  <div 
                    className={`absolute -top-10 left-1/2 -translate-x-1/2 bg-inverse-surface text-white px-2.5 py-1 rounded text-xs transition-opacity pointer-events-none duration-150 shadow-md ${
                      isHovered || data.active ? "opacity-100 scale-100 z-20" : "opacity-0 scale-95"
                    }`}
                  >
                    {data.value} cases
                  </div>

                  {/* Standard bar representation */}
                  <div className="w-full bg-surface-container rounded-t-md h-full flex items-end overflow-hidden">
                    <div 
                      className={`w-full rounded-t-sm transition-all duration-300 ${
                        data.active || isHovered 
                          ? "bg-primary shadow-[0_0_12px_rgba(0,74,198,0.3)]" 
                          : "bg-primary-fixed hover:bg-primary/70"
                      }`}
                      style={{ height: heightStyle }}
                    ></div>
                  </div>

                  <span className={`text-[11px] font-bold mt-1 ${
                    data.active ? "text-primary font-extrabold" : "text-on-surface-variant"
                  }`}>
                    {data.day}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider flex items-center justify-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              <span>Jumlah test case yang dieksekusi per hari</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

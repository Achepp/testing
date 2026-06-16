/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  FlaskConical, 
  LayoutDashboard, 
  Box, 
  Code, 
  BarChart3, 
  Plus 
} from "lucide-react";
import { ScreenType } from "../types";

interface SidebarProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onOpenNewTestModal: () => void;
}

export default function Sidebar({ currentScreen, setScreen, onOpenNewTestModal }: SidebarProps) {
  return (
    <nav className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 bg-surface-container-low py-6 px-4 space-y-6 z-40 border-r border-[#c3c6d7]/30 shadow-sm">
      {/* Brand / Header */}
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <FlaskConical className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-primary tracking-tight">TestingWeb</h1>
          <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">RPL</p>
        </div>
      </div>

      {/* CTA Button */}
      <button 
        id="sidebar-new-test"
        onClick={onOpenNewTestModal}
        className="w-full bg-primary text-white font-semibold text-xs leading-5 py-2.5 px-4 rounded-lg hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 shadow-sm"
      >
        <Plus className="w-4 h-4" />
        <span>New Test Case</span>
      </button>

      {/* Navigation Links */}
      <div className="flex flex-col space-y-1 flex-1">
        {/* Dashboard */}
        <button
          id="sidebar-nav-dashboard"
          onClick={() => setScreen("dashboard")}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all group ${
            currentScreen === "dashboard"
              ? "bg-surface-container-high text-primary font-bold shadow-sm"
              : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
          }`}
        >
          <LayoutDashboard className={`w-4 h-4 ${currentScreen === "dashboard" ? "text-primary" : "text-on-surface-variant group-hover:text-primary"}`} />
          <span>Dashboard</span>
        </button>

        {/* Black Box */}
        <button
          id="sidebar-nav-blackbox"
          onClick={() => setScreen("blackbox")}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all group ${
            currentScreen === "blackbox"
              ? "bg-[#2563eb]/10 text-primary font-bold shadow-sm"
              : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
          }`}
        >
          <Box className={`w-4 h-4 ${currentScreen === "blackbox" ? "text-primary animate-pulse" : "text-on-surface-variant group-hover:text-primary"}`} />
          <span>Black Box</span>
        </button>

        {/* White Box */}
        <button
          id="sidebar-nav-whitebox"
          onClick={() => setScreen("whitebox")}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all group ${
            currentScreen === "whitebox"
              ? "bg-surface-container-high text-primary font-bold shadow-sm"
              : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
          }`}
        >
          <Code className={`w-4 h-4 ${currentScreen === "whitebox" ? "text-primary" : "text-on-surface-variant group-hover:text-primary"}`} />
          <span>White Box</span>
        </button>

        {/* Reports */}
        <button
          id="sidebar-nav-reports"
          onClick={() => setScreen("reports")}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all group ${
            currentScreen === "reports"
              ? "bg-surface-container-high text-primary font-bold shadow-sm"
              : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
          }`}
        >
          <BarChart3 className={`w-4 h-4 ${currentScreen === "reports" ? "text-primary" : "text-on-surface-variant group-hover:text-primary"}`} />
          <span>Reports</span>
        </button>
      </div>

      {/* User Profile */}
      <div className="mt-auto pt-4 border-t border-[#c3c6d7]/30 flex items-center gap-3 px-1">
        <img 
          alt="Student Profile" 
          className="w-8 h-8 rounded-full object-cover border border-[#c3c6d7]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8o3PJW1a2nujJVbpcWIQEi1CtyCigPbLWuga58CKku4qcUcqj9XGNoyg9f91BlYpXaiuqY1ufBk5hlGDHKcsKXH530hK1r8Gli8UxGCr-pJCxqBRXDkKTBl2FKVawT2mVE1M-FguTQIH2QV8zQWM5X73FvNmbXfGzw1k8clOQkPwIB-VlBVYRAhmeBmIB82I9SI25RZCDHOeceg7yYflM6OxjRqqVJRGbriBJgFVArEHWzpib6SDtM8FkKluqsmjuBPETlmhpTlXS"
        />
        <div className="flex flex-col min-w-0">
          <span className="text-xs font-semibold text-on-surface truncate">Mahasiswa</span>
          <span className="text-[10px] text-on-surface-variant truncate">ID: 2026</span>
        </div>
      </div>
    </nav>
  );
}

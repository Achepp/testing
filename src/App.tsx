/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import BlackBox from "./components/BlackBox";
import WhiteBox from "./components/WhiteBox";
import Reports from "./components/Reports";
import NewTestCaseModal from "./components/NewTestCaseModal";
import { ScreenType, TestCase } from "./types";
import { X, FlaskConical, Plus } from "lucide-react";

// Default seed data straight from mockups for visual excellence!
const INITIAL_TEST_CASES: TestCase[] = [
  {
    id: "TC-AUTH-001",
    module: "Autentikasi Core",
    input: '{"usr":"admin", "pwd":"***"}',
    expected: "HTTP 200 OK",
    actual: "HTTP 200 OK",
    status: "Pass",
    timestamp: "20:19:50"
  },
  {
    id: "TC-DAT-042",
    module: "Ingesti Data",
    input: "payload_size=5.2MB",
    expected: "HTTP 413 Payload Too Large",
    actual: "HTTP 500 Internal Error",
    status: "Fail",
    timestamp: "20:20:12"
  },
  {
    id: "TC-API-108",
    module: "Sinkronisasi Gateway",
    input: "GET /api/v1/sync?id=12",
    expected: '{"status":"synced"}',
    actual: '{"status":"synced"}',
    status: "Pass",
    timestamp: "20:21:40"
  },
  {
    id: "TC-UI-005",
    module: "Dashboard Render",
    input: "load_state(dashboard)",
    expected: "render_time < 200ms",
    actual: "145ms",
    status: "Pass",
    timestamp: "20:22:05"
  }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("dashboard");
  const [testCases, setTestCases] = useState<TestCase[]>(INITIAL_TEST_CASES);
  
  // Tabs auto-nav selection index for BlackBox tab
  const [activeBlackboxModuleIndex, setActiveBlackboxModuleIndex] = useState(0);

  // Search parameter
  const [searchTerm, setSearchTerm] = useState("");

  // Modal display states
  const [isNewTestModalOpen, setIsNewTestModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle addition of a new simulated test case
  const handleAddNewTestCase = (newCase: TestCase) => {
    setTestCases((prev) => [newCase, ...prev]);
  };

  // Reset metrics
  const handleResetTestCases = () => {
    setTestCases(INITIAL_TEST_CASES);
  };

  // Switch screens directly or navigate down to sub-tabs easily
  const handleNavigateToModule = (screen: "blackbox" | "whitebox", index: number) => {
    setCurrentScreen(screen);
    if (screen === "blackbox") {
      setActiveBlackboxModuleIndex(index);
    }
  };

  return (
    <div className="bg-surface-container-low text-on-surface flex min-h-screen font-sans antialiased overflow-hidden">
      
      {/* Side Navigation - Left Panel */}
      <Sidebar 
        currentScreen={currentScreen} 
        setScreen={setCurrentScreen} 
        onOpenNewTestModal={() => setIsNewTestModalOpen(true)}
      />

      {/* Reactive Mobile Slide-Out Drawer Navigation Panel */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex animate-fade-in" id="mobile-drawer-modal-overlay">
          {/* Backdrop screen */}
          <div 
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs" 
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          <div className="relative flex flex-col w-64 bg-white h-full p-6 space-y-6 shadow-2xl z-10 animate-fade-in">
            {/* Nav Header */}
            <div className="flex justify-between items-center pb-3 border-b border-[#c3c6d7]/20">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-primary" />
                <h1 className="text-lg font-bold text-primary">TestingLab</h1>
              </div>
              <button 
                id="mobile-drawer-close"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-full text-on-surface-variant hover:bg-[#c3c6d7]/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Actions Link */}
            <button 
              id="mobile-drawer-new-test"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsNewTestModalOpen(true);
              }}
              className="w-full bg-primary text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 shadow-md hover:bg-primary-hover transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Test Case</span>
            </button>

            {/* Nav List */}
            <div className="flex flex-col space-y-1.5 flex-1">
              <button 
                onClick={() => { setCurrentScreen("dashboard"); setIsMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${currentScreen === "dashboard" ? "bg-primary/10 text-primary font-bold" : "text-on-surface-variant"}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => { setCurrentScreen("blackbox"); setIsMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${currentScreen === "blackbox" ? "bg-primary/10 text-primary font-bold" : "text-on-surface-variant"}`}
              >
                Black Box
              </button>
              <button 
                onClick={() => { setCurrentScreen("whitebox"); setIsMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${currentScreen === "whitebox" ? "bg-primary/10 text-primary font-bold" : "text-on-surface-variant"}`}
              >
                White Box
              </button>
              <button 
                onClick={() => { setCurrentScreen("reports"); setIsMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${currentScreen === "reports" ? "bg-primary/10 text-primary font-bold" : "text-on-surface-variant"}`}
              >
                Reports
              </button>
            </div>

            {/* Micro Credit line */}
            <div className="pt-4 border-t border-[#c3c6d7]/20 text-[10px] text-on-surface-variant font-medium select-none">
              © 2024 TestingLab Academy.
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64 relative overflow-hidden bg-surface-container-low">
        
        {/* Universal Top Nav Header */}
        <Header 
          currentScreen={currentScreen}
          setScreen={setCurrentScreen}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Scrollable Canvas View Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 flex flex-col justify-between">
          <div className="max-w-7xl mx-auto w-full pb-8">
            
            {/* Active view selection switch routing */}
            {currentScreen === "dashboard" && (
              <Dashboard 
                testCases={testCases} 
                onNavigateToModule={handleNavigateToModule} 
              />
            )}

            {currentScreen === "blackbox" && (
              <BlackBox 
                onAddTestCase={handleAddNewTestCase} 
                activeModuleTab={activeBlackboxModuleIndex}
              />
            )}

            {currentScreen === "whitebox" && (
              <WhiteBox />
            )}

            {currentScreen === "reports" && (
              <Reports 
                testCases={testCases} 
                onResetTestCases={handleResetTestCases}
                searchTerm={searchTerm}
              />
            )}

          </div>

          {/* Combined Footer element */}
          <footer className="w-full flex flex-col sm:flex-row justify-between items-center px-2 py-4 mt-auto border-t border-[#c3c6d7]/20 bg-transparent select-none text-[11px] text-on-surface-variant font-bold gap-3">
            <span id="footer-branding">© 2026 TestingWeb - Rekayasa Perangkat Lunak.</span>
            <div className="flex gap-4">
              <a href="#documentation" className="hover:text-primary transition-colors cursor-pointer">Sistem Informasi</a>
              <a href="#privacy" className="hover:text-primary transition-colors cursor-pointer">Universitas Pamulang</a>
            </div>
          </footer>
        </main>
      </div>

      {/* Test Case Creator Modal popup view */}
      <NewTestCaseModal 
        isOpen={isNewTestModalOpen}
        onClose={() => setIsNewTestModalOpen(false)}
        onSave={handleAddNewTestCase}
      />
    </div>
  );
}

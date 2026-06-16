/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Search, Bell, HelpCircle, Menu, FlaskConical, User } from "lucide-react";
import { ScreenType } from "../types";

interface HeaderProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onOpenMobileMenu: () => void;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
}

export default function Header({ currentScreen, setScreen, onOpenMobileMenu, searchTerm, setSearchTerm }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#c3c6d7]/20 z-30 w-full flex-shrink-0">
      <div className="flex justify-between items-center w-full px-6 py-3.5 max-w-7xl mx-auto">
        {/* Mobile Left: Menu Toggle & Title */}
        <div className="flex items-center gap-3 md:hidden">
          <button 
            id="mobile-menu-toggle"
            onClick={onOpenMobileMenu}
            className="p-1 rounded-md text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <Menu className="w-6 h-6 text-primary" />
          </button>
          <div className="flex items-center gap-2" onClick={() => setScreen("dashboard")}>
            <FlaskConical className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-extrabold text-primary">TestingLab</h1>
          </div>
        </div>

        {/* Desktop Left (Placeholder to balance the right align, or hidden) */}
        <div className="hidden md:block">
          <span className="text-xs font-semibold text-primary px-3 py-1 bg-primary/10 rounded-full select-none capitalize">
            {currentScreen === "dashboard" ? "overview" : currentScreen === "blackbox" ? "black box simulation" : currentScreen === "whitebox" ? "white box analysis" : "reports dashboard"}
          </span>
        </div>

        {/* Right side: Search and Actions */}
        <div className="flex items-center gap-4 flex-1 md:flex-initial justify-end">
          {/* Search bar */}
          <div className="relative w-48 sm:w-64 max-w-xs">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              id="header-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-low border border-[#c3c6d7]/60 rounded-full py-1.5 pl-10 pr-4 text-xs font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface placeholder:text-on-surface-variant/70"
              placeholder="Search resources, cases..." 
              type="text"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5">
            <button 
              id="bell-notification-btn"
              title="Notifications"
              className="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors relative cursor-pointer"
            >
              <Bell className="w-4 h-4 text-[#434655]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#ba1a1a] rounded-full"></span>
            </button>
            <button 
              id="help-btn"
              title="Help Documentation"
              className="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-[#434655]" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary cursor-pointer active:scale-95 transition-transform overflow-hidden font-bold text-xs" title="User Profile">
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

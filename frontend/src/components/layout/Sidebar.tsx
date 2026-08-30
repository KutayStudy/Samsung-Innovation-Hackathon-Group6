import React from 'react';
import type { ViewState } from '../../types';

interface SidebarProps {
  viewState: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ viewState, onNavigate }) => {
  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col pt-xl pb-lg shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <div className="px-container-padding mb-xl">
        <div className="flex items-center gap-sm text-primary">
          <span className="material-symbols-outlined text-[28px]">spa</span>
          <span className="font-h1 text-h1 tracking-tight">ScreenReflekt</span>
        </div>
      </div>
      <nav className="flex-1 px-md space-y-xs">
        <button
          onClick={() => onNavigate('INITIAL')}
          className={`w-full flex items-center px-lg py-md rounded-xl transition-all duration-300 group ${
            viewState !== 'RESULT'
              ? 'bg-primary-container text-on-primary-container font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined mr-md transition-transform group-hover:scale-110">
            edit_note
          </span>
          <span className="font-body text-body">Input</span>
        </button>
        <button
          onClick={() => viewState === 'RESULT' && onNavigate('RESULT')}
          className={`w-full flex items-center px-lg py-md rounded-xl transition-all duration-300 group ${
            viewState === 'RESULT'
              ? 'bg-primary-container text-on-primary-container font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined mr-md transition-transform group-hover:scale-110">
            self_improvement
          </span>
          <span className="font-body text-body">Reflection</span>
        </button>
      </nav>
      <div className="px-md mt-auto">
        <div className="p-lg bg-tertiary-container/30 rounded-xl mb-lg">
          <p className="text-caption font-caption text-on-tertiary-container text-left">
            A small step toward digital calm.
          </p>
        </div>
      </div>
    </aside>
  );
};

import React from 'react';
import { FlaskConical, ShieldAlert, Monitor, GraduationCap, Database, UploadCloud, AlertTriangle } from 'lucide-react';

interface NavbarProps {
  currentRole: 'student' | 'teacher';
  onRoleChange: (role: 'student' | 'teacher') => void;
  onOpenFirebaseConfig: () => void;
  onOpenDeployModal: () => void;
  isFirebaseConnected: boolean;
  isStudentOnly?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  onOpenFirebaseConfig,
  onOpenDeployModal,
  isFirebaseConnected,
  isStudentOnly = false
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-[0_1px_6px_rgba(15,23,42,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title (Exámenes con Mr White) */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#EAF1F8] flex items-center justify-center shadow-sm border-2 border-[#1E3A5F]/20 overflow-hidden shrink-0" title="Mr White">
              <svg viewBox="0 0 64 64" className="w-9 h-9" aria-hidden="true">
                {/* Hat */}
                <ellipse cx="32" cy="21" rx="22" ry="4.5" fill="#1E293B" />
                <path d="M19 20 L22 9 Q32 6 42 9 L45 20 Z" fill="#1E293B" />
                <rect x="20.5" y="17" width="23" height="2.5" fill="#D49B38" />
                {/* Face */}
                <ellipse cx="32" cy="36" rx="13" ry="15" fill="#F6D5B0" />
                {/* Ears */}
                <circle cx="18.5" cy="36" r="3" fill="#E9C096" />
                <circle cx="45.5" cy="36" r="3" fill="#E9C096" />
                {/* Sunglasses */}
                <rect x="20.5" y="30" width="10" height="6" rx="2" fill="#0F172A" />
                <rect x="33.5" y="30" width="10" height="6" rx="2" fill="#0F172A" />
                <line x1="30.5" y1="32.5" x2="33.5" y2="32.5" stroke="#0F172A" strokeWidth="1.8" />
                {/* Mustache & Goatee */}
                <path d="M25 42 Q32 39 39 42 Q36 44 32 43.5 Q28 44 25 42 Z" fill="#475569" />
                <path d="M27 45 Q32 53 37 45 Q35 50 32 50.5 Q29 50 27 45 Z" fill="#475569" />
                {/* Shirt collar */}
                <path d="M18 58 Q32 50 46 58 L46 64 L18 64 Z" fill="#1E3A5F" />
              </svg>
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
                  Exámenes con <span className="text-[#1E3A5F]">Mr White</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#FDF6E7] text-[#B47B1B] border border-[#EED9AE]">
                  <ShieldAlert className="w-3 h-3 mr-1 text-[#D49B38]" />
                  Exámenes Pro
                </span>
              </div>
              <p className="text-[11px] text-stone-500 hidden sm:block">
                Evaluaciones interactivas con supervisión en vivo y anti-trampas
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {isStudentOnly ? (
              <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#1E3A5F]/10 border border-[#1E3A5F]/20 text-[#1E3A5F] text-xs font-bold shadow-xs">
                <GraduationCap className="w-4 h-4 text-[#1E3A5F]" />
                <span>Portal Alumno (Examen Oficial)</span>
              </div>
            ) : (
              <>
                {/* Role Switcher Pill */}
                <div className="bg-[#F3EFE6] p-1 rounded-full border border-stone-200 flex items-center">
                  <button
                    type="button"
                    onClick={() => onRoleChange('student')}
                    className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      currentRole === 'student'
                        ? 'bg-[#1E3A5F] text-white shadow-sm'
                        : 'text-stone-600 hover:text-slate-900'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Vista Alumno</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRoleChange('teacher')}
                    className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      currentRole === 'teacher'
                        ? 'bg-[#1E3A5F] text-white shadow-sm'
                        : 'text-stone-600 hover:text-slate-900'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Panel Profesor</span>
                  </button>
                </div>

                {/* Firebase Connection Status Pill */}
                <button
                  type="button"
                  onClick={onOpenFirebaseConfig}
                  title="Configuración de Firebase"
                  className={`hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    isFirebaseConnected
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  {isFirebaseConnected ? (
                    <>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <Database className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Nube Activa</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Modo Local</span>
                    </>
                  )}
                </button>

                {/* Deploy & Export Button */}
                <button
                  type="button"
                  onClick={onOpenDeployModal}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-stone-50 text-slate-700 border border-stone-200 hover:border-stone-300 transition-all shadow-xs"
                  title="Desplegar en Vercel y descargar código"
                >
                  <UploadCloud className="w-3.5 h-3.5 text-[#1E3A5F]" />
                  <span className="hidden sm:inline">Vercel</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

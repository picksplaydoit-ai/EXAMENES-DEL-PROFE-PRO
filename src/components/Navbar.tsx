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
          {/* Brand Logo & Title (Química MrWHITE style) */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#1E3A5F] flex items-center justify-center shadow-sm border-2 border-[#D49B38]/40">
              <FlaskConical className="w-5 h-5 text-white" />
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

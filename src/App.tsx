/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StudentView } from './components/StudentView';
import { TeacherView } from './components/TeacherView';
import { FirebaseModal } from './components/FirebaseModal';
import { VercelDeployModal } from './components/VercelDeployModal';
import { firebaseService } from './services/firebaseService';
import { ShieldCheck, GraduationCap, Monitor, ExternalLink, HelpCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<'student' | 'teacher'>('teacher');
  const [isStudentOnly, setIsStudentOnly] = useState(false);
  const [isFirebaseModalOpen, setIsFirebaseModalOpen] = useState(false);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);

  useEffect(() => {
    setIsFirebaseConnected(firebaseService.isConfigured());

    // Check URL parameters (e.g. if student scanned QR code)
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const roleParam = params.get('role');
      const modeParam = params.get('mode');
      const examIdParam = params.get('examId');

      // If accessed via QR code with mode=student_only or role=student or examId, lock exclusively to student view
      if (modeParam === 'student_only' || roleParam === 'student' || Boolean(examIdParam)) {
        setCurrentRole('student');
        setIsStudentOnly(true);
      } else if (roleParam === 'teacher') {
        setCurrentRole('teacher');
        setIsStudentOnly(false);
      } else {
        // Default without parameters: show Teacher panel so the proctor room is immediately available
        setCurrentRole('teacher');
        setIsStudentOnly(false);
      }
    }
  }, []);

  const handleRoleChange = (role: 'student' | 'teacher') => {
    setCurrentRole(role);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('role', role);
      if (role === 'teacher') {
        url.searchParams.delete('mode');
        setIsStudentOnly(false);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleConfigSaved = () => {
    setIsFirebaseConnected(firebaseService.isConfigured());
  };

  return (
    <div className="mrwhite-theme min-h-screen bg-[#FAF8F4] text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navigation */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        onOpenFirebaseConfig={() => setIsFirebaseModalOpen(true)}
        onOpenDeployModal={() => setIsDeployModalOpen(true)}
        isFirebaseConnected={isFirebaseConnected}
        isStudentOnly={isStudentOnly}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentRole === 'student' ? (
          <StudentView 
            isStudentOnly={isStudentOnly}
            onSwitchToTeacher={isStudentOnly ? undefined : () => handleRoleChange('teacher')} 
          />
        ) : (
          <TeacherView 
            onOpenFirebaseConfig={() => setIsFirebaseModalOpen(true)}
            isFirebaseConnected={isFirebaseConnected}
          />
        )}
      </main>

      {/* Bottom Footer */}
      <footer className="border-t border-stone-200/90 bg-white/80 backdrop-blur-sm py-6 px-4 text-xs text-stone-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-[#1E3A5F]">Química MrWHITE · Exámenes</span>
            <span>•</span>
            <span>Supervisión proctoring con <code className="text-[#1E3A5F] font-semibold">visibilitychange</code> + Generador QR</span>
          </div>

          {isStudentOnly ? (
            <div className="flex items-center space-x-3 text-stone-600 text-xs">
              <span className="flex items-center space-x-1.5 text-emerald-700 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Examen Supervisado en Tiempo Real</span>
              </span>
              <span>•</span>
              <button
                type="button"
                onClick={() => {
                  setIsStudentOnly(false);
                  handleRoleChange('teacher');
                }}
                className="text-[11px] text-stone-400 hover:text-stone-700 transition-colors"
                title="Acceso exclusivo para el docente"
              >
                Acceso Docente
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={() => setIsDeployModalOpen(true)}
                className="text-[#1E3A5F] hover:text-[#162C49] font-semibold transition-colors flex items-center space-x-1"
              >
                <span>Descargar HTML Autónomo / Vercel</span>
                <ExternalLink className="w-3 h-3" />
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setIsFirebaseModalOpen(true)}
                className="text-amber-700 hover:text-amber-800 font-semibold transition-colors"
              >
                {isFirebaseConnected ? 'Firebase Conectado' : 'Configurar Firebase RTDB'}
              </button>
            </div>
          )}
        </div>
      </footer>

      {/* Modals */}
      <FirebaseModal
        isOpen={isFirebaseModalOpen}
        onClose={() => setIsFirebaseModalOpen(false)}
        onConfigSaved={handleConfigSaved}
      />

      <VercelDeployModal
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
      />
    </div>
  );
}

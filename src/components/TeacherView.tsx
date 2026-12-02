import React, { useState, useEffect, Suspense, lazy } from 'react';
import { 
  Users, 
  ShieldAlert, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Trash2, 
  RotateCcw, 
  FileSpreadsheet, 
  Search, 
  Eye, 
  Clock, 
  Download, 
  PlusCircle, 
  Sparkles,
  ExternalLink,
  HelpCircle,
  Database,
  X,
  AlertOctagon,
  FileText,
  QrCode,
  Layers,
  RefreshCw,
  Play,
  Pause,
  Timer,
  Hourglass,
  ArrowRightLeft,
  AlignLeft,
  Check,
  StopCircle,
  Award,
  FolderOpen,
  BookOpen,
  LayoutGrid,
  XCircle,
  Minus,
  BarChart3
} from 'lucide-react';
import { StudentExamState, Question, GlobalSessionState, SavedExam, CheatLog } from '../types';
import { firebaseService, ExamDataPayload } from '../services/firebaseService';
import { evaluateOpenAnswer } from '../services/openAnswerEvaluator';

const ExamLoaderModal = lazy(() => import('./ExamLoaderModal').then((m) => ({ default: m.ExamLoaderModal })));
const QRCodeModal = lazy(() => import('./QRCodeModal').then((m) => ({ default: m.QRCodeModal })));
const ExamStatisticsView = lazy(() => import('./ExamStatisticsView').then((m) => ({ default: m.ExamStatisticsView })));

interface TeacherViewProps {
  onOpenFirebaseConfig: () => void;
  isFirebaseConnected: boolean;
}

export const TeacherView: React.FC<TeacherViewProps> = ({
  onOpenFirebaseConfig,
  isFirebaseConnected
}) => {
  const [students, setStudents] = useState<Record<string, StudentExamState>>({});
  const [selectedStudentForModal, setSelectedStudentForModal] = useState<StudentExamState | null>(null);
  const [viewMode, setViewMode] = useState<'matrix' | 'table'>('matrix');
  const [teacherViewMode, setTeacherViewMode] = useState<'proctor' | 'statistics'>('proctor');
  const [inspectedQuestionDetail, setInspectedQuestionDetail] = useState<{
    studentName: string;
    matricula: string;
    questionNumber: number;
    question: Question;
    evaluation: {
      status: 'correct' | 'incorrect' | 'unanswered';
      studentAnswerText: string;
      correctAnswerText: string;
    };
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'waiting' | 'in_progress' | 'cheated' | 'completed'>('all');
  const [lastIncidentStudent, setLastIncidentStudent] = useState<{ name: string; time: number; warnings: number } | null>(null);

  // Active Exam & Global Session State
  const [examData, setExamData] = useState<ExamDataPayload>(firebaseService.getActiveExam());
  const [savedExams, setSavedExams] = useState<SavedExam[]>(firebaseService.getSavedExams());
  const [globalSession, setGlobalSession] = useState<GlobalSessionState>(firebaseService.getGlobalSession());
  const [customDurationMinutes, setCustomDurationMinutes] = useState<number>(20);
  const [remainingSessionSeconds, setRemainingSessionSeconds] = useState<number>(20 * 60);

  // Modals & Confirmation States
  const [isExamLoaderOpen, setIsExamLoaderOpen] = useState(false);
  const [examLoaderTab, setExamLoaderTab] = useState<'create' | 'library'>('create');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);
  const [clearSuccessToast, setClearSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Subscribe to real-time student changes, exam changes & global session
  useEffect(() => {
    const unsubStudents = firebaseService.subscribeToStudents((updatedStudents) => {
      setStudents(updatedStudents);

      // Detect recent incident in the last 12 seconds
      const now = Date.now();
      let mostRecentCheat: { name: string; time: number; warnings: number } | null = null;

      Object.values(updatedStudents).forEach((st) => {
        if (st.cheatLogs && st.cheatLogs.length > 0) {
          const lastLog = st.cheatLogs[st.cheatLogs.length - 1];
          if (now - lastLog.timestamp < 12000) {
            if (!mostRecentCheat || lastLog.timestamp > mostRecentCheat.time) {
              mostRecentCheat = {
                name: st.fullName,
                time: lastLog.timestamp,
                warnings: st.cheatWarningsCount
              };
            }
          }
        }
      });

      if (mostRecentCheat) {
        setLastIncidentStudent(mostRecentCheat);
      }
    });

    const unsubExam = firebaseService.subscribeToExam((data) => {
      setExamData(data);
    });

    // Ensure teacher loads the latest active exam from Firestore on mount
    firebaseService.fetchActiveExam(true).then((fresh) => {
      if (fresh && Array.isArray(fresh.questions) && fresh.questions.length > 0) {
        setExamData(fresh);
      }
    }).catch(() => {});

    const unsubSession = firebaseService.subscribeToGlobalSession((session) => {
      setGlobalSession(session);
      if (session.durationMinutes) {
        setCustomDurationMinutes(session.durationMinutes);
      }
    });

    const unsubSaved = firebaseService.subscribeToSavedExams((exams) => {
      setSavedExams(exams);
    });

    return () => {
      unsubStudents();
      unsubExam();
      unsubSession();
      unsubSaved();
    };
  }, []);

  // Synchronized countdown display on teacher side
  useEffect(() => {
    if (globalSession.status !== 'active') return;

    const tick = () => {
      if (globalSession.endsAt) {
        const diff = Math.max(0, Math.floor((globalSession.endsAt - Date.now()) / 1000));
        setRemainingSessionSeconds(diff);
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [globalSession.status, globalSession.endsAt]);

  const studentList = Object.values(students);
  const activeQuestions = examData.questions || [];
  const totalExamPoints = activeQuestions.reduce((acc, q) => acc + q.points, 0) || 100;

  // Metrics
  const totalStudents = studentList.length;
  const waitingStudents = studentList.filter((s) => s.status === 'waiting');
  const inProgressCount = studentList.filter((s) => s.status === 'in_progress').length;
  const completedCount = studentList.filter((s) => s.status === 'submitted').length;
  const cheatedCount = studentList.filter((s) => s.status === 'forced_submission_cheat' || s.cheatWarningsCount >= 3).length;
  
  const averageScore = totalStudents > 0
    ? Math.round(studentList.reduce((acc, s) => acc + (s.score || 0), 0) / totalStudents)
    : 0;

  // Filter students
  const filteredStudents = studentList.filter((st) => {
    const matchesSearch = 
      st.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.matricula.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (statusFilter === 'waiting') return st.status === 'waiting';
    if (statusFilter === 'in_progress') return st.status === 'in_progress';
    if (statusFilter === 'cheated') return st.cheatWarningsCount > 0;
    if (statusFilter === 'completed') return st.status === 'submitted' || st.status === 'forced_submission_cheat';

    return true;
  });

  // Helper to evaluate each question for a student (Palomita ✓ / Tache ✗ / Pendiente)
  const evaluateStudentQuestion = (q: Question, studentAns: any, manualOverride?: boolean): {
    status: 'correct' | 'incorrect' | 'unanswered';
    studentAnswerText: string;
    correctAnswerText: string;
  } => {
    if (studentAns === undefined || studentAns === null || studentAns === '') {
      return {
        status: 'unanswered',
        studentAnswerText: 'Sin responder aún',
        correctAnswerText: q.type === 'opcion_multiple' && q.options && typeof q.correctAnswer === 'number' && q.options[q.correctAnswer]
          ? `${String.fromCharCode(65 + q.correctAnswer)}) ${q.options[q.correctAnswer]}`
          : 'Clave oficial'
      };
    }

    if (q.type === 'opcion_multiple' && q.options) {
      const isCorrect = studentAns === q.correctAnswer;
      const ansText = typeof studentAns === 'number' && q.options[studentAns]
        ? `${String.fromCharCode(65 + studentAns)}) ${q.options[studentAns]}`
        : String(studentAns);
      const correctText = typeof q.correctAnswer === 'number' && q.options[q.correctAnswer]
        ? `${String.fromCharCode(65 + q.correctAnswer)}) ${q.options[q.correctAnswer]}`
        : '-';

      return {
        status: isCorrect ? 'correct' : 'incorrect',
        studentAnswerText: ansText,
        correctAnswerText: correctText
      };
    }

    if (q.type === 'verdadero_falso') {
      const isCorrect = (studentAns === q.correctAnswer) ||
        (studentAns === 0 && (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero')) ||
        (studentAns === 1 && (q.correctAnswer === 1 || q.correctAnswer === false || q.correctAnswer === 'Falso')) ||
        (studentAns === true && (q.correctAnswer === 0 || q.correctAnswer === true)) ||
        (studentAns === false && (q.correctAnswer === 1 || q.correctAnswer === false));
      const studentLabel = (studentAns === 0 || studentAns === true || studentAns === 'Verdadero') ? 'Verdadero' : (studentAns === 1 || studentAns === false || studentAns === 'Falso') ? 'Falso' : String(studentAns);
      const correctLabel = (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero') ? 'Verdadero' : 'Falso';
      return {
        status: isCorrect ? 'correct' : 'incorrect',
        studentAnswerText: studentLabel,
        correctAnswerText: correctLabel
      };
    }

    if (q.type === 'relacionar' && q.pairs) {
      const matches: Record<string, string> = studentAns || {};
      let correctPairs = 0;
      q.pairs.forEach((p) => {
        if (matches[p.id] === p.right) correctPairs++;
      });
      const isCorrect = correctPairs === q.pairs.length;
      return {
        status: isCorrect ? 'correct' : 'incorrect',
        studentAnswerText: `${correctPairs}/${q.pairs.length} parejas`,
        correctAnswerText: 'Todas las parejas correctas'
      };
    }

    if (q.type === 'abierta') {
      const isCorrect = evaluateOpenAnswer(studentAns, q, manualOverride);
      return {
        status: isCorrect ? 'correct' : 'incorrect',
        studentAnswerText: typeof studentAns === 'string' ? studentAns : 'Respuesta abierta',
        correctAnswerText: q.referenceAnswer || 'Respuesta de desarrollo'
      };
    }

    return {
      status: 'unanswered',
      studentAnswerText: 'Sin responder',
      correctAnswerText: '-'
    };
  };

  const handleToggleOpenGrade = async (student: StudentExamState, questionId: string, isApproved: boolean) => {
    const updatedManual = {
      ...(student.manualGrades || {}),
      [questionId]: isApproved
    };

    let earnedPoints = 0;
    const maxPts = activeQuestions.reduce((acc, q) => acc + (q.points || 0), 0) || student.maxScore || 100;

    activeQuestions.forEach((q) => {
      const ans = student.answers?.[q.id];
      if (ans === undefined || ans === null) return;
      if (q.type === 'opcion_multiple') {
        if (ans === q.correctAnswer) earnedPoints += q.points;
      } else if (q.type === 'verdadero_falso') {
        const isMatch =
          ans === q.correctAnswer ||
          (ans === 0 && (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero')) ||
          (ans === 1 && (q.correctAnswer === 1 || q.correctAnswer === false || q.correctAnswer === 'Falso'));
        if (isMatch) earnedPoints += q.points;
      } else if (q.type === 'relacionar' && q.pairs && q.pairs.length > 0) {
        const matches: Record<string, string> = ans || {};
        let rightPairs = 0;
        q.pairs.forEach((p) => {
          if (matches[p.id] === p.right) rightPairs++;
        });
        earnedPoints += Math.round((q.points * rightPairs) / q.pairs.length);
      } else if (q.type === 'abierta') {
        if (evaluateOpenAnswer(ans, q, updatedManual[q.id])) {
          earnedPoints += q.points;
        }
      }
    });

    const percentage = maxPts > 0 ? Math.round((earnedPoints / maxPts) * 100) : 0;
    const updatedStudent: StudentExamState = {
      ...student,
      manualGrades: updatedManual,
      score: earnedPoints,
      maxScore: maxPts,
      percentage
    };

    setSelectedStudentForModal(updatedStudent);
    await firebaseService.syncStudent(updatedStudent);
    showNotification(
      isApproved
        ? `✓ Pregunta aprobada para ${student.fullName} (Nueva nota: ${percentage}%)`
        : `✗ Pregunta rechazada para ${student.fullName} (Nueva nota: ${percentage}%)`
    );
  };

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleQuickSwitchExam = async (examId: string) => {
    if (!examId) return;
    const activeStudentsCount = Object.values(students).filter((s) => s.status === 'in_progress').length;
    if (activeStudentsCount > 0) {
      const confirmed = window.confirm(
        `⚠️ Hay ${activeStudentsCount} alumno(s) respondiendo el examen actual.\n\nSi cambias de examen ahora, se reiniciará la sala y se borrarán las respuestas en curso.\n\n¿Deseas continuar?`
      );
      if (!confirmed) return;
    }
    const activated = await firebaseService.activateSavedExam(examId, true);
    if (activated) {
      setExamData({
        examId: activated.id,
        title: activated.title,
        questions: activated.questions,
        updatedAt: Date.now()
      });
      showNotification(`✓ Examen activo cambiado a: "${activated.title}" (${activated.questions.length} reactivos)`);
    }
  };

  const handleOpenCreateNewExam = () => {
    setExamLoaderTab('create');
    setIsExamLoaderOpen(true);
  };

  const handleOpenSavedExamsLibrary = () => {
    setExamLoaderTab('library');
    setIsExamLoaderOpen(true);
  };

  // Start Exam For Everyone
  const handleStartExamForEveryone = async (durationOverride?: number) => {
    const duration = Math.max(1, durationOverride || customDurationMinutes || 20);
    setCustomDurationMinutes(duration);
    await firebaseService.startExamForEveryone(duration);
    showNotification(`🚀 ¡Examen iniciado para todos! Temporizador global de ${duration} minutos corriendo.`);
  };

  // Reset Session To Waiting Room
  const handleResetSessionToWaitingRoom = async () => {
    await firebaseService.resetSessionToWaitingRoom();
    showNotification('⏸️ Sala de Espera reactivada.');
  };

  // Format helpers for Excel and UI
  const formatTime = (ts?: number): string => {
    if (!ts) return '-';
    const d = new Date(ts);
    return d.toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDuration = (startMs?: number, endMs?: number): string => {
    if (!startMs || !endMs) return '-';
    const diffMs = endMs - startMs;
    if (diffMs < 0) return '0 min';
    const totalSec = Math.floor(diffMs / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    if (min === 0) return `${sec} seg`;
    if (sec === 0) return `${min} min`;
    return `${min} min ${sec} s`;
  };

  // Export to Excel (.xlsx) con 4 hojas: Resumen Calificaciones, Detalle de Respuestas, Auditoría Anti-Trampas y Datos del Examen
  const handleExportExcel = async (studentsOverride?: StudentExamState[] | unknown) => {
    const XLSX = await import('xlsx');
    const listToExport = (Array.isArray(studentsOverride) && studentsOverride.length > 0)
      ? studentsOverride
      : (studentList.length > 0 ? studentList : Object.values(students));

    if (listToExport.length === 0) {
      showNotification('No hay alumnos registrados para exportar.');
      return;
    }

    // 1. Hoja Resumen de Calificaciones
    const summaryData = listToExport.map((st, index) => {
      const isApproved = (st.percentage || 0) >= 60;
      
      // Determine exact start and finish times
      const effectiveStart = st.startedAt || (st.status !== 'waiting' ? globalSession.startedAt : undefined);
      const effectiveEnd = st.submittedAt || ((st.status === 'submitted' || st.status === 'forced_submission_cheat') 
        ? (st.lastActive || globalSession.endsAt || Date.now()) 
        : undefined);
      
      const durationText = formatDuration(effectiveStart, effectiveEnd);

      return {
        '#': index + 1,
        'Matrícula / Código': st.matricula,
        'Nombre Completo': st.fullName,
        'Estado': st.status === 'forced_submission_cheat'
          ? 'Expulsado por Faltas'
          : st.status === 'submitted'
          ? 'Completado'
          : st.status === 'waiting'
          ? 'En Sala de Espera'
          : 'En Curso',
        'Puntaje Obtenido': st.score,
        'Puntaje Máximo': st.maxScore || totalExamPoints,
        'Porcentaje': `${st.percentage}%`,
        'Dictamen': isApproved ? 'APROBADO' : 'REPROBADO',
        'Faltas Anti-Trampas': st.cheatWarningsCount || 0,
        'Hora de Inicio': formatTime(effectiveStart),
        'Hora de Fin': formatTime(effectiveEnd),
        'Tiempo Empleado': durationText
      };
    });

    // 2. Hoja Detalle de Respuestas por Pregunta
    const detailData = listToExport.map((st) => {
      const row: Record<string, any> = {
        'Matrícula': st.matricula,
        'Alumno': st.fullName,
        'Calificación Final': `${st.score}/${st.maxScore || totalExamPoints} (${st.percentage}%)`
      };

      activeQuestions.forEach((q, idx) => {
        const ans = st.answers ? st.answers[q.id] : undefined;
        let displayAns = 'Sin responder';
        if (q.type === 'opcion_multiple') {
          if (typeof ans === 'number' && q.options && q.options[ans] !== undefined) {
            const isCorrect = ans === q.correctAnswer;
            displayAns = `${String.fromCharCode(65 + ans)}) ${q.options[ans]} [${isCorrect ? 'CORRECTO' : 'INCORRECTO'}]`;
          }
        } else if (q.type === 'verdadero_falso') {
          const isCorrect = (ans === q.correctAnswer) ||
            (ans === 0 && (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero')) ||
            (ans === 1 && (q.correctAnswer === 1 || q.correctAnswer === false || q.correctAnswer === 'Falso')) ||
            (ans === true && (q.correctAnswer === 0 || q.correctAnswer === true)) ||
            (ans === false && (q.correctAnswer === 1 || q.correctAnswer === false));
          const label = (ans === 0 || ans === true || ans === 'Verdadero') ? 'Verdadero' : (ans === 1 || ans === false || ans === 'Falso') ? 'Falso' : String(ans);
          displayAns = `${label} [${isCorrect ? 'CORRECTO' : 'INCORRECTO'}]`;
        } else if (q.type === 'relacionar') {
          if (ans && typeof ans === 'object') {
            displayAns = Object.entries(ans).map(([leftId, rightVal]) => {
              const pair = q.pairs?.find((p) => p.id === leftId);
              const leftText = pair ? pair.left : leftId;
              const isMatch = pair ? pair.right === rightVal : false;
              return `${leftText} ➔ ${rightVal} [${isMatch ? 'CORRECTO' : 'INCORRECTO'}]`;
            }).join('; ');
          }
        } else if (q.type === 'abierta') {
          displayAns = typeof ans === 'string' ? ans : 'Sin respuesta';
        }
        row[`Reactivo ${idx + 1} (${q.points} pts)`] = displayAns;
      });

      return row;
    });

    // 3. Hoja Bitácora Anti-Trampas
    const cheatData: any[] = [];
    listToExport.forEach((st) => {
      if (st.cheatLogs && st.cheatLogs.length > 0) {
        st.cheatLogs.forEach((log: CheatLog) => {
          cheatData.push({
            'Matrícula': st.matricula,
            'Alumno': st.fullName,
            'Infracción #': log.warningNumber,
            'Motivo de Falta': log.reason,
            'Hora Registrada': formatTime(log.timestamp)
          });
        });
      }
    });

    // 4. Hoja Datos Generales del Examen
    const approvedCount = listToExport.filter(s => (s.percentage || 0) >= 60).length;
    const avgScore = listToExport.length > 0 
      ? Math.round(listToExport.reduce((acc, s) => acc + (s.score || 0), 0) / listToExport.length) 
      : 0;

    const examGeneralInfo = [
      { 'Parámetro': 'Título del Examen', 'Valor': examData.title },
      { 'Parámetro': 'Fecha de Aplicación', 'Valor': new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' }) },
      { 'Parámetro': 'Hora Oficial Inicio Examen', 'Valor': globalSession.startedAt ? formatTime(globalSession.startedAt) : 'No iniciada' },
      { 'Parámetro': 'Hora Oficial Fin / Cierre', 'Valor': globalSession.endsAt ? formatTime(globalSession.endsAt) : 'Sin límite' },
      { 'Parámetro': 'Duración Configurada (minutos)', 'Valor': globalSession.durationMinutes || customDurationMinutes || 20 },
      { 'Parámetro': 'Total de Alumnos Registrados', 'Valor': listToExport.length },
      { 'Parámetro': 'Alumnos Aprobados (>=60%)', 'Valor': approvedCount },
      { 'Parámetro': 'Alumnos Reprobados (<60%)', 'Valor': listToExport.length - approvedCount },
      { 'Parámetro': 'Promedio General del Grupo', 'Valor': `${avgScore} / ${totalExamPoints} pts` },
      { 'Parámetro': 'Tasa de Aprobación', 'Valor': `${listToExport.length > 0 ? Math.round((approvedCount / listToExport.length) * 100) : 0}%` }
    ];

    // Crear Workbook
    const wb = XLSX.utils.book_new();

    const wsSummary = XLSX.utils.json_to_sheet(summaryData);
    wsSummary['!cols'] = [
      { wch: 5 },   // #
      { wch: 18 },  // Matrícula
      { wch: 32 },  // Nombre
      { wch: 22 },  // Estado
      { wch: 16 },  // Puntaje Obtenido
      { wch: 16 },  // Puntaje Máximo
      { wch: 14 },  // Porcentaje
      { wch: 14 },  // Dictamen
      { wch: 20 },  // Faltas Anti-Trampas
      { wch: 18 },  // Hora de Inicio
      { wch: 18 },  // Hora de Fin
      { wch: 20 }   // Tiempo Empleado
    ];
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen Calificaciones');

    if (detailData.length > 0) {
      const wsDetail = XLSX.utils.json_to_sheet(detailData);
      XLSX.utils.book_append_sheet(wb, wsDetail, 'Detalle de Respuestas');
    }

    if (cheatData.length > 0) {
      const wsCheat = XLSX.utils.json_to_sheet(cheatData);
      wsCheat['!cols'] = [
        { wch: 18 },
        { wch: 30 },
        { wch: 12 },
        { wch: 45 },
        { wch: 18 }
      ];
      XLSX.utils.book_append_sheet(wb, wsCheat, 'Auditoría Anti-Trampas');
    }

    // 4. Hoja Estadísticas y Psicometría de Reactivos
    const questionsStatData = activeQuestions.map((q, qIdx) => {
      let correct = 0;
      let incorrect = 0;
      listToExport.forEach((st) => {
        const studentAns = st.answers ? st.answers[q.id] : undefined;
        if (studentAns !== undefined && studentAns !== null && studentAns !== '') {
          const evalRes = evaluateStudentQuestion(q, studentAns, st.manualGrades?.[q.id]);
          if (evalRes.status === 'correct') correct++;
          else if (evalRes.status === 'incorrect') incorrect++;
        }
      });
      const totalAnswers = correct + incorrect;
      const successRate = totalAnswers > 0 ? Math.round((correct / totalAnswers) * 100) : 0;
      const errorRate = 100 - successRate;
      const diffLevel = totalAnswers === 0 ? 'Sin respuestas' : successRate < 45 ? 'Alta (Difícil)' : successRate > 75 ? 'Baja (Fácil)' : 'Media';

      return {
        '#': qIdx + 1,
        'Pregunta': q.question,
        'Tipo': q.type === 'opcion_multiple' ? 'Opción Múltiple' : q.type === 'verdadero_falso' ? 'Verdadero o Falso' : q.type === 'relacionar' ? 'Relacionar' : 'Abierta',
        'Tema': q.topic || 'General',
        'Puntos': q.points,
        'Aciertos': correct,
        'Errores': incorrect,
        'Total Respuestas': totalAnswers,
        '% Tasa Acierto': `${successRate}%`,
        '% Tasa Error': `${errorRate}%`,
        'Nivel Dificultad': diffLevel
      };
    });

    const wsStats = XLSX.utils.json_to_sheet(questionsStatData);
    wsStats['!cols'] = [
      { wch: 5 },
      { wch: 45 },
      { wch: 18 },
      { wch: 20 },
      { wch: 8 },
      { wch: 10 },
      { wch: 10 },
      { wch: 16 },
      { wch: 14 },
      { wch: 14 },
      { wch: 16 }
    ];
    XLSX.utils.book_append_sheet(wb, wsStats, 'Estadísticas de Reactivos');

    const wsInfo = XLSX.utils.json_to_sheet(examGeneralInfo);
    wsInfo['!cols'] = [{ wch: 35 }, { wch: 45 }];
    XLSX.utils.book_append_sheet(wb, wsInfo, 'Datos del Examen');

    const cleanTitle = examData.title.replace(/[\\/*?[\]:]/g, '_').replace(/\s+/g, '_');
    const dateStr = new Date().toISOString().slice(0, 10);
    const fileName = `Reporte_Examen_${cleanTitle}_${dateStr}.xlsx`;

    XLSX.writeFile(wb, fileName);
    showNotification(`📊 Archivo Excel "${fileName}" descargado con éxito.`);
  };

  // Finalizar Examen para Todos y abrir descarga de Excel
  const handleFinishExam = async () => {
    const now = Date.now();
    const currentStudents = { ...students };
    const updatePromises: Promise<void>[] = [];
    const updatedStudentList: StudentExamState[] = [];

    Object.values(currentStudents).forEach((st) => {
      if (st.status === 'in_progress' || st.status === 'waiting') {
        const updated: StudentExamState = {
          ...st,
          status: 'submitted',
          startedAt: st.startedAt || globalSession.startedAt || now,
          submittedAt: st.submittedAt || now
        };
        updatedStudentList.push(updated);
        updatePromises.push(firebaseService.syncStudent(updated));
      } else {
        updatedStudentList.push(st);
      }
    });

    await Promise.all(updatePromises);
    await firebaseService.setGlobalSession({
      ...globalSession,
      status: 'finished',
      updatedAt: now
    });
    showNotification('🏁 Examen finalizado para todos. Generando Excel...');
    handleExportExcel(updatedStudentList);
  };

  // Export to CSV
  const handleExportCSV = () => {
    const listToExport = studentList.length > 0 ? studentList : Object.values(students);
    if (listToExport.length === 0) {
      showNotification('No hay alumnos registrados para exportar.');
      return;
    }

    const headers = ['Matricula', 'Nombre Completo', 'Estado', 'Puntaje Obtenido', 'Puntaje Maximo', 'Porcentaje', 'Faltas Anti-Trampas', 'Hora Inicio', 'Hora Fin', 'Tiempo Empleado'];
    const rows = listToExport.map((st) => {
      const effectiveStart = st.startedAt || (st.status !== 'waiting' ? globalSession.startedAt : undefined);
      const effectiveEnd = st.submittedAt || ((st.status === 'submitted' || st.status === 'forced_submission_cheat') 
        ? (st.lastActive || globalSession.endsAt || Date.now()) 
        : undefined);
      const durationText = formatDuration(effectiveStart, effectiveEnd);

      return [
        `"${st.matricula}"`,
        `"${st.fullName}"`,
        `"${st.status === 'forced_submission_cheat' ? 'Expulsado por Faltas' : st.status === 'submitted' ? 'Completado' : st.status === 'waiting' ? 'En Sala de Espera' : 'En Curso'}"`,
        st.score,
        st.maxScore || totalExamPoints,
        `${st.percentage}%`,
        st.cheatWarningsCount,
        effectiveStart ? `"${formatTime(effectiveStart)}"` : '""',
        effectiveEnd ? `"${formatTime(effectiveEnd)}"` : '""',
        `"${durationText}"`
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Reporte_${examData.title.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetStudent = async (studentId: string) => {
    await firebaseService.resetStudentAttempt(studentId);
    if (selectedStudentForModal?.id === studentId) {
      setSelectedStudentForModal(null);
    }
    showNotification(`Intento del alumno ${studentId} reiniciado.`);
  };

  const handleDeleteStudent = async (studentId: string) => {
    await firebaseService.deleteStudent(studentId);
    if (selectedStudentForModal?.id === studentId) {
      setSelectedStudentForModal(null);
    }
    showNotification(`Registro de ${studentId} eliminado.`);
  };

  // CONTROL DE BASE DE DATOS: Limpiar / Reiniciar Resultados
  const handleConfirmClearDatabase = async () => {
    await firebaseService.clearAllStudents();
    setSelectedStudentForModal(null);
    setIsClearConfirmOpen(false);
    setClearSuccessToast(true);
    setTimeout(() => setClearSuccessToast(false), 4000);
  };

  const handleSeedDemo = () => {
    firebaseService.seedDemoStudents();
    showNotification('Alumnos de prueba generados en la base de datos.');
  };

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-indigo-600 border border-indigo-400 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-indigo-200" />
          <span className="text-xs sm:text-sm font-bold">{toastMessage}</span>
          <button type="button" onClick={() => setToastMessage(null)} className="text-indigo-200 hover:text-white ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Toast Alert when database reset */}
      {clearSuccessToast && (
        <div className="bg-emerald-600 border border-emerald-400 text-white p-4 rounded-2xl shadow-xl flex items-center justify-between animate-in fade-in">
          <div className="flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-xs sm:text-sm font-bold">
              ¡Base de datos de alumnos reiniciada con éxito! La plataforma está limpia para recibir al nuevo grupo.
            </span>
          </div>
          <button type="button" onClick={() => setClearSuccessToast(false)} className="text-emerald-100 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Banner Alert when incident detected in real-time */}
      {lastIncidentStudent && (
        <div className="bg-gradient-to-r from-rose-900/90 to-red-900/90 border-2 border-rose-500 rounded-2xl p-4 shadow-xl text-white flex items-center justify-between animate-pulse">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-rose-600">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs uppercase font-extrabold tracking-wider text-rose-300">
                🚨 Alerta Anti-Trampas en Vivo
              </p>
              <p className="text-sm font-bold">
                El alumno <span className="underline">{lastIncidentStudent.name}</span> acaba de salir de la pestaña del examen.
                {lastIncidentStudent.warnings >= 3 ? (
                  <span className="ml-2 font-black text-white bg-rose-700 px-2 py-0.5 rounded text-xs">
                    ¡EXPULSIÓN AUTOMÁTICA EJECUTADA!
                  </span>
                ) : (
                  <span className="ml-2 text-rose-200 text-xs">
                    (Infracción {lastIncidentStudent.warnings} de 3)
                  </span>
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLastIncidentStudent(null)}
            className="text-xs text-rose-300 hover:text-white px-2 py-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* ========================================================
          1. CONTROL DE SALA DE ESPERA KAHOOT & TEMPORIZADOR GLOBAL
          ======================================================== */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-950/90 via-purple-950/90 to-slate-900/90 border-2 border-indigo-500/40 p-4 shadow-sm backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 ${
                globalSession.status === 'active'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse'
                  : globalSession.status === 'finished'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  globalSession.status === 'active' 
                    ? 'bg-emerald-400 animate-ping' 
                    : globalSession.status === 'finished'
                    ? 'bg-amber-400'
                    : 'bg-indigo-400'
                }`} />
                <span>
                  {globalSession.status === 'active' 
                    ? 'Examen en Vivo (Cronómetro Corriendo)' 
                    : globalSession.status === 'finished'
                    ? 'Examen Concluido (Resultados Listos)'
                    : 'Sala de Espera Kahoot (Abierta)'}
                </span>
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {waitingStudents.length} alumno(s) formado(s)
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
              Control de Inicio & Temporizador Sincronizado
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl hidden sm:block">
              Los alumnos se forman en la sala de espera y al iniciar el examen todos los dispositivos arrancan al unísono.
            </p>
          </div>

          {/* Timer Setup & Start CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {globalSession.status === 'waiting_room' ? (
              <>
                <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-2.5 flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-pink-400 shrink-0 ml-1" />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Tiempo de Prueba</span>
                    <div className="flex items-center space-x-1.5">
                      <input
                        type="number"
                        min="1"
                        max="180"
                        value={customDurationMinutes}
                        onChange={(e) => setCustomDurationMinutes(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 bg-slate-800 border border-slate-600 rounded-lg px-2 py-0.5 text-center text-sm font-bold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                      />
                      <span className="text-xs text-slate-300 font-bold">min</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleStartExamForEveryone()}
                  className="px-6 py-3.5 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-400 hover:to-indigo-500 shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2.5 transform active:scale-95"
                >
                  <Play className="w-5 h-5 fill-white" />
                  <span>Comenzar Examen para Todos</span>
                </button>
              </>
            ) : globalSession.status === 'active' ? (
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {/* Active Global Clock */}
                <div className="bg-slate-900 border-2 border-indigo-500/50 rounded-2xl px-5 py-2.5 flex items-center space-x-3 text-white shadow-inner">
                  <Hourglass className="w-5 h-5 text-pink-400 animate-spin-slow" />
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Tiempo Restante</span>
                    <span className="text-xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-300">
                      {formatSeconds(remainingSessionSeconds)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetSessionToWaitingRoom}
                  className="px-4 py-3 rounded-2xl font-bold text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all flex items-center space-x-2"
                >
                  <Pause className="w-4 h-4 text-amber-400" />
                  <span>Pausar / Sala</span>
                </button>

                <button
                  type="button"
                  onClick={handleFinishExam}
                  className="px-4 py-3 rounded-2xl font-bold text-xs text-white bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 border border-rose-500/50 shadow-lg shadow-rose-600/30 transition-all flex items-center space-x-2"
                  title="Finaliza el examen para todos y abre la descarga en Excel"
                >
                  <StopCircle className="w-4 h-4 text-white" />
                  <span>Finalizar Examen</span>
                </button>
              </div>
            ) : (
              /* Finished State */
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleExportExcel()}
                  className="px-6 py-3.5 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 shadow-xl shadow-emerald-600/35 transition-all flex items-center space-x-2 border border-emerald-400/40"
                >
                  <FileSpreadsheet className="w-5 h-5 text-white" />
                  <span>Descargar Resultados en Excel (.xlsx)</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetSessionToWaitingRoom}
                  className="px-4 py-3.5 rounded-2xl font-bold text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all flex items-center space-x-2"
                >
                  <RotateCcw className="w-4 h-4 text-indigo-400" />
                  <span>Nueva Sala de Espera</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Live Roster of Formed Students in Waiting Room */}
        <div className="mt-5 pt-4 border-t border-indigo-500/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-300 flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Alumnos formados en la Sala de Espera ({waitingStudents.length})</span>
            </span>
            <span className="text-[11px] text-slate-400">
              {waitingStudents.length === 0 ? 'Esperando a que los alumnos ingresen su matrícula...' : 'Listos para iniciar'}
            </span>
          </div>

          {waitingStudents.length > 0 ? (
            <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
              {waitingStudents.map((st) => (
                <div
                  key={st.id}
                  className="bg-indigo-950/70 border border-indigo-500/40 rounded-xl px-3 py-1.5 flex items-center space-x-2 shadow-sm animate-in fade-in"
                >
                  <div className="w-5 h-5 rounded-lg bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center">
                    {st.fullName.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold text-white">{st.fullName}</span>
                  <span className="text-[10px] font-mono text-indigo-300">({st.matricula})</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Comparte el Código QR o el enlace para que los alumnos ingresen su nombre y aparezcan aquí al instante.</span>
              <button
                type="button"
                onClick={() => setIsQrModalOpen(true)}
                className="text-indigo-400 hover:text-indigo-300 underline font-semibold ml-2 shrink-0"
              >
                Abrir QR
              </button>
            </div>
          )}
        </div>
      </div>

      {/* EXAM CONTROL & QR COMMAND BAR */}
      <div className="bg-gradient-to-br from-slate-800/90 via-slate-850 to-slate-900 rounded-2xl border border-slate-700/80 p-4 shadow-sm backdrop-blur-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Active Exam Metadata & Quick Switcher */}
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  Examen Activo en Tiempo Real
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  🛡️ Anti-Copia: Orden y Opciones Barajados
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  • {activeQuestions.length} reactivos ({totalExamPoints} pts) • {
                    Array.from(new Set(activeQuestions.map(q => q.type))).map(t => 
                      t === 'opcion_multiple' ? 'Opción Múltiple' : 
                      t === 'verdadero_falso' ? 'V/F' : 
                      t === 'relacionar' ? 'Relacionar' : 'Abiertas'
                    ).join(', ') || 'Multi-Reactivo'
                  }
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                {examData.title}
              </h2>
              
              {/* Quick Exam Selector Dropdown */}
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Cambiar Examen:</span>
                <select
                  value={savedExams.find((e) => e.title === examData.title)?.id || ''}
                  onChange={(e) => handleQuickSwitchExam(e.target.value)}
                  className="bg-slate-950/80 border border-slate-700 hover:border-indigo-500/60 rounded-xl px-2.5 py-1 text-xs text-indigo-200 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {savedExams.map((ex) => (
                    <option key={ex.id} value={ex.id} className="bg-slate-900 text-white">
                      {ex.title} ({ex.questions.length} preguntas)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons: Crear Nuevo Examen, Mis Exámenes, QR Code & Reset Database */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Crear Nuevo Examen */}
            <button
              type="button"
              onClick={handleOpenCreateNewExam}
              className="px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-md shadow-indigo-600/30 transition-all flex items-center space-x-1.5 transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Crear Nuevo Examen</span>
            </button>

            {/* Mis Exámenes Guardados */}
            <button
              type="button"
              onClick={handleOpenSavedExamsLibrary}
              className="px-3.5 py-2.5 rounded-xl font-bold text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all flex items-center space-x-1.5"
            >
              <FolderOpen className="w-4 h-4 text-indigo-400" />
              <span>Mis Exámenes ({savedExams.length})</span>
            </button>

            {/* View QR Code (with Start Exam inside) */}
            <button
              type="button"
              onClick={() => setIsQrModalOpen(true)}
              className="px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-600/25 border border-emerald-500/40 transition-all flex items-center space-x-2"
            >
              <QrCode className="w-4 h-4 text-white" />
              <span>Código QR & Iniciar</span>
            </button>

            {/* Clear Database Results */}
            <button
              type="button"
              onClick={() => setIsClearConfirmOpen(true)}
              title="Borra los intentos anteriores de los alumnos para iniciar con un nuevo grupo"
              className="px-3 py-2.5 rounded-xl font-bold text-xs text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all flex items-center space-x-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
              <span>Nuevo Grupo</span>
            </button>

            {/* Direct Button for Estadísticas */}
            <button
              type="button"
              onClick={() => setTeacherViewMode(teacherViewMode === 'statistics' ? 'proctor' : 'statistics')}
              className={`px-3 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center space-x-1.5 ${
                teacherViewMode === 'statistics'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-purple-300 bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-purple-400" />
              <span>{teacherViewMode === 'statistics' ? 'Ver Monitor' : 'Estadísticas'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Navigation Tabs: Monitor en Vivo vs Estadísticas de Reactivos */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 p-2 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setTeacherViewMode('proctor')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 ${
              teacherViewMode === 'proctor'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Monitor en Vivo ({studentList.length} alumnos)</span>
          </button>

          <button
            type="button"
            onClick={() => setTeacherViewMode('statistics')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 ${
              teacherViewMode === 'statistics'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30'
                : 'text-purple-300 hover:text-white hover:bg-purple-500/10'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-purple-400" />
            <span>📊 Estadísticas y Dificultad de Reactivos ({activeQuestions.length} preguntas)</span>
          </button>
        </div>

        {teacherViewMode === 'statistics' && (
          <span className="text-[11px] font-semibold text-purple-300 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/25 hidden md:inline">
            ✨ Psicometría y Reactivos Más Difíciles / Fáciles
          </span>
        )}
      </div>

      {/* Conditionally render Statistics View or Live Proctoring Board */}
      {teacherViewMode === 'statistics' ? (
        <Suspense fallback={<div className="p-8 text-center text-sm text-stone-500">Cargando estadísticas...</div>}>
          <ExamStatisticsView
            examTitle={examData.title}
            questions={activeQuestions}
            students={studentList}
            onExportExcel={handleExportExcel}
            onBackToProctor={() => setTeacherViewMode('proctor')}
          />
        </Suspense>
      ) : (
        <>
      {/* Main Header & Real-time Indicator */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Monitor de Supervisión en Vivo
            </h1>
            <span className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Firebase RTDB en Vivo</span>
            </span>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Supervisa el avance de los alumnos y detecta cambios de pestaña al instante.
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {studentList.length === 0 && (
            <button
              type="button"
              onClick={handleSeedDemo}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Cargar Alumnos Demo</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleExportExcel()}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-600/30 border border-emerald-500/40 transition-all"
            title="Descargar libro Excel completo (.xlsx) con notas y reactivos"
          >
            <FileSpreadsheet className="w-4 h-4 text-white" />
            <span>Descargar Excel (.xlsx)</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
            title="Descargar versión ligera en CSV"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Students */}
        <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Alumnos</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {totalStudents}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Registrados en la prueba</p>
        </div>

        {/* In Progress */}
        <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">En Examen</span>
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
            {inProgressCount}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Respondiendo activamente</p>
        </div>

        {/* Completed Normally */}
        <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Completados</span>
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400">
            {completedCount}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Entregados con éxito</p>
        </div>

        {/* Cheated / Expelled */}
        <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Sancionados</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-rose-400">
            {cheatedCount}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Expulsados por 3 faltas</p>
        </div>

        {/* Group Average */}
        <div className="col-span-2 sm:col-span-1 bg-slate-800/80 rounded-2xl border border-slate-700/80 p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Promedio</span>
            <span className="text-xs font-mono font-bold text-pink-400">PTS</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            {averageScore} <span className="text-sm text-slate-500 font-normal">/ {totalExamPoints}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Calificación promedio</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-800/90 rounded-2xl border border-slate-700/80 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre o matrícula..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800 overflow-x-auto">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Todos ({totalStudents})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('waiting')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === 'waiting'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              En Sala ({waitingStudents.length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('in_progress')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === 'in_progress'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              En Examen ({inProgressCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('cheated')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === 'cheated'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Con Faltas ({studentList.filter((s) => s.cheatWarningsCount > 0).length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === 'completed'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Finalizados ({completedCount + cheatedCount})
            </button>
          </div>

          {/* View Mode Switcher: Matriz Reactivo x Reactivo vs Tabla */}
          <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-700/80">
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                viewMode === 'matrix'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Ver en vivo qué tal va cada alumno pregunta por pregunta con palomitas (✓) y taches (✗)"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Desglose en Vivo (✓ / ✗)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                viewMode === 'table'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Vista de tabla resumen"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-300" />
              <span>Tabla</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Students Monitor (Matrix View or Table View) */}
      <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 shadow-xl overflow-hidden">
        {filteredStudents.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-500 mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-white">No hay alumnos conectados</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
              Muestra el <strong>Código QR</strong> a tus alumnos o comparte el enlace. Cuando ingresen su matrícula aparecerán aquí al instante con sus respuestas en tiempo real (palomitas ✓ y taches ✗) y registro de faltas.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsQrModalOpen(true)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all flex items-center space-x-2"
              >
                <QrCode className="w-4 h-4" />
                <span>Mostrar Código QR</span>
              </button>

              <button
                type="button"
                onClick={handleSeedDemo}
                className="px-4 py-2 rounded-xl text-xs font-bold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Generar Alumnos de Ejemplo (Demo)</span>
              </button>
            </div>
          </div>
        ) : viewMode === 'matrix' ? (
          /* ========================================================
             VIEW MODE 1: MATRIZ EN VIVO REACTIVO POR REACTIVO (✓ / ✗)
             ======================================================== */
          <div className="p-4 sm:p-6 space-y-4">
            {/* Live Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs">
              <div className="flex items-center space-x-2 text-slate-300">
                <span className="font-bold text-white flex items-center">
                  <Eye className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                  Monitor Docente Reactivo por Reactivo (En Tiempo Real):
                </span>
                <span className="text-[11px] text-slate-400 hidden md:inline">
                  • Solo tú puedes ver este desglose evaluativo
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                <span className="flex items-center space-x-1.5 text-emerald-300">
                  <span className="w-4 h-4 rounded bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center font-black text-emerald-400">✓</span>
                  <span>Palomita (Respuesta Correcta)</span>
                </span>
                <span className="flex items-center space-x-1.5 text-rose-300">
                  <span className="w-4 h-4 rounded bg-rose-500/20 border border-rose-500/50 flex items-center justify-center font-black text-rose-400">✗</span>
                  <span>Tache (Respuesta Incorrecta)</span>
                </span>
                <span className="flex items-center space-x-1.5 text-slate-400">
                  <span className="w-4 h-4 rounded bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-slate-500">-</span>
                  <span>Sin responder</span>
                </span>
                <span className="flex items-center space-x-1 text-amber-300 border-l border-slate-700 pl-3">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  <span>Faltas Anti-Trampas</span>
                </span>
              </div>
            </div>

            {/* Matrix Student Cards */}
            <div className="space-y-4">
              {filteredStudents.map((st) => {
                const answeredCount = Object.keys(st.answers || {}).length;
                const totalQCount = activeQuestions.length || 1;
                const progressPct = Math.round((answeredCount / totalQCount) * 100);

                let correctCount = 0;
                let incorrectCount = 0;
                let unansweredCount = 0;

                const evaluatedQuestions = activeQuestions.map((q, idx) => {
                  const studentAns = st.answers ? st.answers[q.id] : undefined;
                  const evaluation = evaluateStudentQuestion(q, studentAns, st.manualGrades?.[q.id]);
                  if (evaluation.status === 'correct') correctCount++;
                  else if (evaluation.status === 'incorrect') incorrectCount++;
                  else unansweredCount++;
                  return {
                    q,
                    qNumber: idx + 1,
                    evaluation
                  };
                });

                const hasFaltas = st.cheatWarningsCount > 0;

                return (
                  <div
                    key={st.id}
                    className={`rounded-2xl border p-4 sm:p-5 transition-all shadow-lg ${
                      st.cheatWarningsCount >= 3
                        ? 'bg-rose-950/25 border-rose-500/60 ring-1 ring-rose-500/40'
                        : hasFaltas
                        ? 'bg-slate-850/90 border-amber-500/50'
                        : 'bg-slate-900/90 border-slate-700/80 hover:border-slate-600'
                    }`}
                  >
                    {/* Top Row: Identity, Status, Faltas, Score & Action Buttons */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                      {/* Left: Avatar, Name, Matricula & Status */}
                      <div className="flex items-center space-x-3.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-sm ${
                          st.status === 'forced_submission_cheat'
                            ? 'bg-rose-600 text-white'
                            : st.status === 'waiting'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : st.status === 'submitted'
                            ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {st.fullName.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-extrabold text-white text-sm sm:text-base">
                              {st.fullName}
                            </h3>
                            <span className="font-mono text-xs text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                              {st.matricula}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 mt-1">
                            {st.status === 'waiting' ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse mr-1" />
                                Sala de Espera
                              </span>
                            ) : st.status === 'in_progress' ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1" />
                                En Examen (En Vivo)
                              </span>
                            ) : st.status === 'forced_submission_cheat' ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black bg-rose-600 text-white">
                                <AlertOctagon className="w-3 h-3 mr-1" />
                                Expulsado (3 faltas)
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                                <CheckCircle2 className="w-3 h-3 mr-1 text-indigo-400" />
                                Completado
                              </span>
                            )}

                            <span className="text-[11px] text-slate-400 font-mono">
                              • {answeredCount} de {totalQCount} respondidas ({progressPct}%)
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Faltas, Calificación, Counters & Actions */}
                      <div className="flex flex-wrap items-center gap-3">
                        {/* FALTAS ANTI-TRAMPAS (Muy visible para el docente) */}
                        <div className="flex items-center space-x-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Faltas:</span>
                          {st.cheatWarningsCount === 0 ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              <Check className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                              0 Faltas (Limpio)
                            </span>
                          ) : st.cheatWarningsCount === 1 ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                              <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-400" />
                              1 / 3 Falta
                            </span>
                          ) : st.cheatWarningsCount === 2 ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-bold bg-orange-500/25 text-orange-300 border border-orange-500/50 animate-pulse">
                              <AlertTriangle className="w-3.5 h-3.5 mr-1 text-orange-400" />
                              2 / 3 Faltas (En Riesgo)
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-black bg-rose-600 text-white shadow-md shadow-rose-600/40 animate-bounce">
                              <AlertOctagon className="w-3.5 h-3.5 mr-1 text-white" />
                              3 FALTAS (BLOQUEADO)
                            </span>
                          )}
                        </div>

                        {/* Live Score */}
                        <div className="bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 text-right">
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase">Calificación en Vivo</span>
                          <span className="text-sm font-black text-white font-mono">{st.score} <span className="text-xs font-normal text-slate-400">/ {totalExamPoints} pts</span> ({st.percentage}%)</span>
                        </div>

                        {/* Live Counter Badges: Palomitas ✓, Taches ✗, Pendientes ⏳ */}
                        <div className="flex items-center space-x-1.5 bg-slate-950/90 p-1 rounded-xl border border-slate-800 text-xs font-mono font-bold">
                          <span className="px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1" title={`${correctCount} respuestas correctas con palomita`}>
                            <span className="text-emerald-400">✓</span>
                            <span>{correctCount}</span>
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center space-x-1" title={`${incorrectCount} respuestas incorrectas con tache`}>
                            <span className="text-rose-400">✗</span>
                            <span>{incorrectCount}</span>
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 flex items-center space-x-1" title={`${unansweredCount} reactivos sin responder`}>
                            <span className="text-slate-500">-</span>
                            <span>{unansweredCount}</span>
                          </span>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-1.5 pl-2 border-l border-slate-800">
                          <button
                            type="button"
                            onClick={() => setSelectedStudentForModal(st)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                            title="Auditoría completa del alumno"
                          >
                            <Eye className="w-4 h-4 text-indigo-400" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleResetStudent(st.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                            title="Reiniciar intento"
                          >
                            <RotateCcw className="w-4 h-4 text-amber-400" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(st.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/50 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
                            title="Eliminar registro"
                          >
                            <Trash2 className="w-4 h-4 text-rose-400" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Palomitas (✓) and Taches (✗) for each question */}
                    <div className="pt-3.5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center">
                          <span>Desglose Reactivo por Reactivo ({evaluatedQuestions.length} Preguntas):</span>
                        </span>
                        <span className="text-[10px] text-slate-500 italic hidden sm:inline">
                          Haz clic en cualquier palomita (✓) o tache (✗) para ver el reactivo y la opción elegida
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {evaluatedQuestions.map((item) => {
                          const { q, qNumber, evaluation } = item;
                          const isCorrect = evaluation.status === 'correct';
                          const isIncorrect = evaluation.status === 'incorrect';
                          const isUnanswered = evaluation.status === 'unanswered';

                          return (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => setInspectedQuestionDetail({
                                studentName: st.fullName,
                                matricula: st.matricula,
                                questionNumber: qNumber,
                                question: q,
                                evaluation
                              })}
                              title={`P${qNumber}: ${q.question}\n• Respuesta del alumno: ${evaluation.studentAnswerText} (${isCorrect ? '✓ CORRECTA' : isIncorrect ? '✗ INCORRECTA' : 'Pendiente'})\n• Clave oficial: ${evaluation.correctAnswerText}\n(Haz clic para ver detalle)`}
                              className={`px-2 py-1 rounded-lg text-xs font-mono font-bold border transition-all flex items-center space-x-1 cursor-pointer transform active:scale-95 ${
                                isCorrect
                                  ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border-emerald-500/50 shadow-sm shadow-emerald-500/10'
                                  : isIncorrect
                                  ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border-rose-500/50 shadow-sm shadow-rose-500/10'
                                  : 'bg-slate-950/60 hover:bg-slate-900 text-slate-500 border-slate-800'
                              }`}
                            >
                              {isCorrect && <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />}
                              {isIncorrect && <X className="w-3.5 h-3.5 text-rose-400 stroke-[3]" />}
                              {isUnanswered && <Minus className="w-3 h-3 text-slate-600" />}
                              <span>P{qNumber}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ========================================================
             VIEW MODE 2: TABLA RESUMEN CON DESGLOSE EN VIVO (✓ / ✗)
             ======================================================== */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/80 bg-slate-900/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-4 sm:px-6">Alumno / Matrícula</th>
                  <th className="py-3.5 px-4">Estado en Vivo</th>
                  <th className="py-3.5 px-4">Progreso</th>
                  <th className="py-3.5 px-4">Calificación</th>
                  <th className="py-3.5 px-4">Faltas Anti-Trampas</th>
                  <th className="py-3.5 px-4 min-w-[240px]">Desglose en Vivo (✓ / ✗)</th>
                  <th className="py-3.5 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60 text-xs text-slate-200">
                {filteredStudents.map((st) => {
                  const answeredCount = Object.keys(st.answers || {}).length;
                  const totalQCount = activeQuestions.length || 1;
                  const progressPct = Math.round((answeredCount / totalQCount) * 100);

                  return (
                    <tr 
                      key={st.id} 
                      className={`hover:bg-slate-700/30 transition-colors ${
                        st.cheatWarningsCount >= 3 ? 'bg-rose-950/15' : ''
                      }`}
                    >
                      {/* Name & Matricula */}
                      <td className="py-4 px-4 sm:px-6">
                        <div className="flex items-center space-x-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                            st.status === 'forced_submission_cheat'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : st.status === 'waiting'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : st.status === 'submitted'
                              ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          }`}>
                            {st.fullName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm">
                              {st.fullName}
                            </div>
                            <div className="text-[11px] font-mono text-indigo-300">
                              {st.matricula}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        {st.status === 'waiting' ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse mr-1.5" />
                            En Sala de Espera
                          </span>
                        ) : st.status === 'in_progress' ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1.5" />
                            En Examen
                          </span>
                        ) : st.status === 'forced_submission_cheat' ? (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse">
                            <ShieldAlert className="w-3.5 h-3.5 mr-1 text-rose-400" />
                            Expulsado (3 faltas)
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-indigo-400" />
                            Completado
                          </span>
                        )}
                      </td>

                      {/* Progress */}
                      <td className="py-4 px-4">
                        <div className="w-32">
                          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                            <span>{answeredCount} / {totalQCount}</span>
                            <span>{progressPct}%</span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-indigo-500 h-full rounded-full transition-all"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Score */}
                      <td className="py-4 px-4">
                        <div className="font-extrabold text-sm text-white">
                          {st.score} <span className="text-[11px] font-normal text-slate-400">/ {totalExamPoints}</span>
                        </div>
                        <span className={`text-[11px] font-bold ${st.percentage >= 60 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {st.percentage}%
                        </span>
                      </td>

                      {/* Cheat Warnings Counter Pill */}
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          {st.cheatWarningsCount === 0 ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              0 Faltas (Limpio)
                            </span>
                          ) : st.cheatWarningsCount === 1 ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                              <AlertTriangle className="w-3 h-3 mr-1 text-amber-400" />
                              1 / 3 Falta
                            </span>
                          ) : st.cheatWarningsCount === 2 ? (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-orange-500/20 text-orange-300 border border-orange-500/40">
                              <AlertTriangle className="w-3 h-3 mr-1 text-orange-400" />
                              2 / 3 Faltas (En Riesgo)
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-black bg-rose-600 text-white shadow-md shadow-rose-600/30">
                              <AlertOctagon className="w-3 h-3 mr-1 text-white animate-bounce" />
                              3 / 3 FALTAS (BLOQUEADO)
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Live Question-by-Question Palomitas and Taches column */}
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap items-center gap-1 max-w-xs">
                          {activeQuestions.slice(0, 15).map((q, idx) => {
                            const studentAns = st.answers ? st.answers[q.id] : undefined;
                            const evaluation = evaluateStudentQuestion(q, studentAns, st.manualGrades?.[q.id]);
                            const isCorrect = evaluation.status === 'correct';
                            const isIncorrect = evaluation.status === 'incorrect';

                            return (
                              <button
                                key={q.id}
                                type="button"
                                onClick={() => setInspectedQuestionDetail({
                                  studentName: st.fullName,
                                  matricula: st.matricula,
                                  questionNumber: idx + 1,
                                  question: q,
                                  evaluation
                                })}
                                title={`P${idx + 1}: ${q.question}\n• Respuesta: ${evaluation.studentAnswerText} (${isCorrect ? '✓ CORRECTA' : isIncorrect ? '✗ INCORRECTA' : 'Pendiente'})\n• Clave: ${evaluation.correctAnswerText}`}
                                className={`w-6 h-6 rounded text-[10px] font-mono font-bold flex items-center justify-center border transition-all ${
                                  isCorrect
                                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                                    : isIncorrect
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                                    : 'bg-slate-900/60 text-slate-500 border-slate-800'
                                }`}
                              >
                                {isCorrect ? '✓' : isIncorrect ? '✗' : '-'}
                              </button>
                            );
                          })}
                          {activeQuestions.length > 15 && (
                            <button
                              type="button"
                              onClick={() => setSelectedStudentForModal(st)}
                              className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold ml-1"
                            >
                              +{activeQuestions.length - 15} más
                            </button>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            type="button"
                            onClick={() => setSelectedStudentForModal(st)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                            title="Ver respuestas e historial de advertencias"
                          >
                            <Eye className="w-4 h-4 text-indigo-400" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleResetStudent(st.id)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                            title="Reiniciar intento (permitir volver a hacer el examen)"
                          >
                            <RotateCcw className="w-4 h-4 text-amber-400" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(st.id)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-900/50 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
                            title="Eliminar registro"
                          >
                            <Trash2 className="w-4 h-4 text-rose-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
        </>
      )}

      {/* ========================================================
          STUDENT AUDIT & DETAILS MODAL
          ======================================================== */}
      {selectedStudentForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                  {selectedStudentForModal.fullName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">
                    {selectedStudentForModal.fullName}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Matrícula: <span className="text-indigo-300 font-semibold">{selectedStudentForModal.matricula}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudentForModal(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 space-y-6 overflow-y-auto">
              {/* Score & Violations Quick Bar */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Calificación</span>
                  <div className="text-2xl font-black text-white mt-1">
                    {selectedStudentForModal.score} <span className="text-sm font-normal text-slate-400">/ {totalExamPoints} ({selectedStudentForModal.percentage}%)</span>
                  </div>
                </div>

                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Infracciones Registradas</span>
                  <div className={`text-2xl font-black mt-1 ${
                    selectedStudentForModal.cheatWarningsCount >= 3 ? 'text-rose-400' : selectedStudentForModal.cheatWarningsCount > 0 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {selectedStudentForModal.cheatWarningsCount} / 3
                  </div>
                </div>
              </div>

              {/* Timing Bar: Hora de Inicio, Hora de Fin, Tiempo Empleado */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Hora de Inicio</span>
                  <span className="text-xs font-mono font-bold text-indigo-300 mt-0.5 block">
                    {formatTime(selectedStudentForModal.startedAt || (selectedStudentForModal.status !== 'waiting' ? globalSession.startedAt : undefined))}
                  </span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Hora de Fin / Envío</span>
                  <span className="text-xs font-mono font-bold text-teal-300 mt-0.5 block">
                    {formatTime(selectedStudentForModal.submittedAt || ((selectedStudentForModal.status === 'submitted' || selectedStudentForModal.status === 'forced_submission_cheat') ? (selectedStudentForModal.lastActive || globalSession.endsAt) : undefined))}
                  </span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Tiempo Empleado</span>
                  <span className="text-xs font-mono font-bold text-amber-300 mt-0.5 block">
                    {formatDuration(
                      selectedStudentForModal.startedAt || (selectedStudentForModal.status !== 'waiting' ? globalSession.startedAt : undefined),
                      selectedStudentForModal.submittedAt || ((selectedStudentForModal.status === 'submitted' || selectedStudentForModal.status === 'forced_submission_cheat') ? (selectedStudentForModal.lastActive || globalSession.endsAt) : undefined)
                    )}
                  </span>
                </div>
              </div>

              {/* Cheating Timeline Log */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center">
                  <ShieldAlert className="w-4 h-4 mr-1.5 text-rose-400" />
                  Bitácora de Salidas de Pestaña (Anti-Trampas)
                </h4>

                {(!selectedStudentForModal.cheatLogs || selectedStudentForModal.cheatLogs.length === 0) ? (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    <span>Sin incidencias. El alumno no abandonó la pestaña durante el examen.</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedStudentForModal.cheatLogs.map((log, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-slate-300 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-rose-400 mr-2">Infracción #{log.warningNumber}:</span>
                          <span>{log.reason}</span>
                        </div>
                        <span className="font-mono text-slate-400 text-[11px]">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Answers Breakdown against active questions */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center">
                  <HelpCircle className="w-4 h-4 mr-1.5 text-indigo-400" />
                  Respuestas del Alumno ({Object.keys(selectedStudentForModal.answers || {}).length} / {activeQuestions.length})
                </h4>

                <div className="space-y-3">
                  {activeQuestions.map((q, idx) => {
                    const studentAns = selectedStudentForModal.answers ? selectedStudentForModal.answers[q.id] : undefined;
                    const hasAnswered = studentAns !== undefined && studentAns !== null;

                    if (q.type === 'abierta') {
                      const text = typeof studentAns === 'string' ? studentAns : '';
                      const isSubstantial = evaluateOpenAnswer(
                        studentAns,
                        q,
                        selectedStudentForModal.manualGrades?.[q.id]
                      );

                      return (
                        <div key={q.id} className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 text-xs space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-white flex items-center space-x-1.5">
                              <AlignLeft className="w-3.5 h-3.5 text-purple-400" />
                              <span>{idx + 1}. {q.question}</span>
                            </span>
                            {hasAnswered ? (
                              <span className={`font-bold shrink-0 ml-2 ${isSubstantial ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {isSubstantial ? `✓ Correcta (+${q.points}pts)` : '✗ Incorrecta (0pts)'}
                              </span>
                            ) : (
                              <span className="text-slate-500 italic shrink-0 ml-2">Sin responder</span>
                            )}
                          </div>

                          {hasAnswered && (
                            <div className="text-[11px] text-slate-300 space-y-1.5 pt-2 border-t border-slate-700/60 font-mono">
                              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-700">
                                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-0.5">Respuesta del alumno:</span>
                                <p className="text-slate-200">{text || '(Respuesta vacía)'}</p>
                              </div>
                              {(q.referenceAnswer || q.explanation) && (
                                <div className="bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-500/30 text-emerald-300">
                                  <span className="text-[10px] text-emerald-400 uppercase font-bold block mb-0.5">Criterio / Respuesta Modelo:</span>
                                  <p>{q.referenceAnswer || q.explanation}</p>
                                </div>
                              )}
                              <div className="flex items-center justify-end space-x-2 pt-1 font-sans">
                                <button
                                  type="button"
                                  onClick={() => handleToggleOpenGrade(selectedStudentForModal, q.id, true)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors flex items-center space-x-1 ${
                                    isSubstantial
                                      ? 'bg-emerald-600 text-white border-emerald-600'
                                      : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'
                                  }`}
                                >
                                  <Check className="w-3 h-3" />
                                  <span>Aprobar (+{q.points} pts)</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleOpenGrade(selectedStudentForModal, q.id, false)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors flex items-center space-x-1 ${
                                    !isSubstantial
                                      ? 'bg-rose-600 text-white border-rose-600'
                                      : 'bg-white text-rose-700 border-rose-300 hover:bg-rose-50'
                                  }`}
                                >
                                  <X className="w-3 h-3" />
                                  <span>Rechazar (0 pts)</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    if (q.type === 'relacionar') {
                      const matches: Record<string, string> = studentAns || {};
                      const pairs = q.pairs || [];
                      let correctPairsCount = 0;
                      pairs.forEach((p) => {
                        if (matches[p.id] === p.right) correctPairsCount++;
                      });
                      const pairScore = pairs.length > 0 ? Math.round((q.points * correctPairsCount) / pairs.length) : 0;

                      return (
                        <div key={q.id} className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 text-xs space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white flex items-center space-x-1.5">
                              <ArrowRightLeft className="w-3.5 h-3.5 text-pink-400" />
                              <span>{idx + 1}. {q.question}</span>
                            </span>
                            {hasAnswered ? (
                              <span className="text-pink-400 font-bold shrink-0 ml-2">{correctPairsCount}/{pairs.length} pares ({pairScore}pts)</span>
                            ) : (
                              <span className="text-slate-500 italic shrink-0 ml-2">Sin responder</span>
                            )}
                          </div>

                          {hasAnswered && (
                            <div className="text-[11px] text-slate-300 space-y-1.5 pt-2 border-t border-slate-700/60 font-mono">
                              {pairs.map((p) => {
                                const userRight = matches[p.id];
                                const isMatchRight = userRight === p.right;
                                return (
                                  <div key={p.id} className="flex items-center justify-between p-1.5 rounded bg-slate-900/60 border border-slate-800">
                                    <span className="text-slate-300 font-bold">{p.left}:</span>
                                    <span className={isMatchRight ? 'text-emerald-400' : 'text-rose-400'}>
                                      {userRight || '(No emparejado)'}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    if (q.type === 'verdadero_falso') {
                      const isCorrect = (studentAns === q.correctAnswer) ||
                        (studentAns === 0 && (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero')) ||
                        (studentAns === 1 && (q.correctAnswer === 1 || q.correctAnswer === false || q.correctAnswer === 'Falso')) ||
                        (studentAns === true && (q.correctAnswer === 0 || q.correctAnswer === true)) ||
                        (studentAns === false && (q.correctAnswer === 1 || q.correctAnswer === false));
                      const studentLabel = (studentAns === 0 || studentAns === true || studentAns === 'Verdadero') ? 'Verdadero' : (studentAns === 1 || studentAns === false || studentAns === 'Falso') ? 'Falso' : String(studentAns);
                      const correctLabel = (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero') ? 'Verdadero' : 'Falso';

                      return (
                        <div key={q.id} className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 text-xs space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white">
                              {idx + 1}. [V/F] {q.question}
                            </span>
                            {hasAnswered ? (
                              isCorrect ? (
                                <span className="text-emerald-400 font-bold shrink-0 ml-2">Correcta (+{q.points}pts)</span>
                              ) : (
                                <span className="text-rose-400 font-bold shrink-0 ml-2">Incorrecta (0pts)</span>
                              )
                            ) : (
                              <span className="text-slate-500 italic shrink-0 ml-2">Sin responder</span>
                            )}
                          </div>

                          {hasAnswered && (
                            <div className="text-[11px] text-slate-300 space-y-1 pt-1 border-t border-slate-700/60 font-mono">
                              <p>
                                • Marcó: <span className={isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>{studentLabel}</span>
                              </p>
                              {!isCorrect && (
                                <p className="text-emerald-400 font-bold">
                                  • Respuesta correcta: {correctLabel}
                                </p>
                              )}
                            </div>
                          )}

                          {q.explanation && (
                            <p className="text-[11px] text-slate-400 italic pt-1 border-t border-slate-700/60">
                              💡 Justificación: {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    }

                    // opcion_multiple
                    const options = q.options || [];
                    const pickedIdx = studentAns as number | undefined;
                    const isCorrect = pickedIdx === q.correctAnswer;

                    return (
                      <div key={q.id} className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 text-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">
                            {idx + 1}. {q.question}
                          </span>
                          {hasAnswered ? (
                            isCorrect ? (
                              <span className="text-emerald-400 font-bold shrink-0 ml-2">Correcta (+{q.points}pts)</span>
                            ) : (
                              <span className="text-rose-400 font-bold shrink-0 ml-2">Incorrecta (0pts)</span>
                            )
                          ) : (
                            <span className="text-slate-500 italic shrink-0 ml-2">Sin responder</span>
                          )}
                        </div>

                        {hasAnswered && (
                          <div className="text-[11px] text-slate-300 space-y-1 pt-1 border-t border-slate-700/60 font-mono">
                            <p>
                              • Marcó: <span className={isCorrect ? 'text-emerald-400' : 'text-rose-400'}>{pickedIdx !== undefined && options[pickedIdx] ? options[pickedIdx] : 'Opción no registrada'}</span>
                            </p>
                            {!isCorrect && (
                              <p className="text-emerald-400">
                                • Correcta era: {typeof q.correctAnswer === 'number' && options[q.correctAnswer] ? options[q.correctAnswer] : 'N/A'}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleResetStudent(selectedStudentForModal.id)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 transition-colors flex items-center space-x-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar Intento del Alumno</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedStudentForModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          QUESTION INSPECTOR MODAL (PALOMITA ✓ / TACHE ✗ DETALLE)
          ======================================================== */}
      {inspectedQuestionDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-lg w-full bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
              <div className="flex items-center space-x-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                  inspectedQuestionDetail.evaluation.status === 'correct'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : inspectedQuestionDetail.evaluation.status === 'incorrect'
                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
                  {inspectedQuestionDetail.evaluation.status === 'correct' ? '✓' : inspectedQuestionDetail.evaluation.status === 'incorrect' ? '✗' : '-'}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                    <span>Reactivo #{inspectedQuestionDetail.questionNumber}</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                      inspectedQuestionDetail.evaluation.status === 'correct'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : inspectedQuestionDetail.evaluation.status === 'incorrect'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {inspectedQuestionDetail.evaluation.status === 'correct' 
                        ? `✓ Correcta (+${inspectedQuestionDetail.question.points} pts)` 
                        : inspectedQuestionDetail.evaluation.status === 'incorrect' 
                        ? '✗ Incorrecta (0 pts)' 
                        : '⏳ Sin responder aún'}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Alumno: <strong className="text-white">{inspectedQuestionDetail.studentName}</strong> • Matrícula: <span className="text-indigo-300 font-mono">{inspectedQuestionDetail.matricula}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectedQuestionDetail(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Question Body */}
            <div className="p-5 space-y-4 overflow-y-auto">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                  Enunciado de la Pregunta:
                </span>
                <p className="text-sm font-semibold text-white leading-relaxed bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                  {inspectedQuestionDetail.question.question}
                </p>
                {inspectedQuestionDetail.question.imageUrl && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 max-h-48 flex items-center justify-center">
                    <img 
                      src={inspectedQuestionDetail.question.imageUrl} 
                      alt="Referencia" 
                      className="max-h-48 object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Answers Comparison */}
              <div className="space-y-2.5">
                <div className={`p-3 rounded-xl border ${
                  inspectedQuestionDetail.evaluation.status === 'correct'
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200'
                    : inspectedQuestionDetail.evaluation.status === 'incorrect'
                    ? 'bg-rose-950/20 border-rose-500/40 text-rose-200'
                    : 'bg-slate-800/50 border-slate-700 text-slate-300'
                }`}>
                  <span className="text-[10px] uppercase font-bold tracking-wider block opacity-75">
                    {inspectedQuestionDetail.evaluation.status === 'correct' ? '✓ Respuesta Marcada por el Alumno (Correcta):' : '✗ Respuesta Marcada por el Alumno (Incorrecta):'}
                  </span>
                  <p className="text-xs sm:text-sm font-bold mt-1">
                    {inspectedQuestionDetail.evaluation.studentAnswerText}
                  </p>
                </div>

                {inspectedQuestionDetail.evaluation.status === 'incorrect' && (
                  <div className="p-3 rounded-xl border bg-emerald-950/20 border-emerald-500/40 text-emerald-200">
                    <span className="text-[10px] uppercase font-bold tracking-wider block opacity-75">
                      ✓ Clave Correcta Oficial del Reactivo:
                    </span>
                    <p className="text-xs sm:text-sm font-bold mt-1">
                      {inspectedQuestionDetail.evaluation.correctAnswerText}
                    </p>
                  </div>
                )}

                {inspectedQuestionDetail.question.explanation && (
                  <div className="p-3 rounded-xl border bg-indigo-950/20 border-indigo-500/30 text-indigo-200 text-xs">
                    <span className="text-[10px] uppercase font-bold tracking-wider block text-indigo-400">
                      Explicación / Justificación:
                    </span>
                    <p className="mt-1 leading-relaxed">
                      {inspectedQuestionDetail.question.explanation}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-3.5 border-t border-slate-800 bg-slate-900/90 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setInspectedQuestionDetail(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Entendido / Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      <Suspense fallback={null}>
        {isExamLoaderOpen && (
          <ExamLoaderModal
            isOpen={isExamLoaderOpen}
            initialTab={examLoaderTab}
            onClose={() => setIsExamLoaderOpen(false)}
            onExamLoaded={(title, questions, examId, durationMinutes) => {
              const resolvedId = examId || `exam_${Date.now()}`;
              setExamData({ examId: resolvedId, title, questions, updatedAt: Date.now() });
              if (durationMinutes) {
                setCustomDurationMinutes(durationMinutes);
              }
            }}
          />
        )}

        {isQrModalOpen && (
          <QRCodeModal
            isOpen={isQrModalOpen}
            onClose={() => setIsQrModalOpen(false)}
            examTitle={examData.title}
            examId={examData.examId}
            globalSession={globalSession}
            waitingStudentsCount={waitingStudents.length}
            initialDurationMinutes={customDurationMinutes}
            onStartExam={handleStartExamForEveryone}
            onPauseExam={handleResetSessionToWaitingRoom}
            onFinishExam={handleFinishExam}
            onExportExcel={handleExportExcel}
          />
        )}
      </Suspense>

      {/* CONFIRM CLEAR DATABASE MODAL */}
      {isClearConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-md w-full bg-slate-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <RefreshCw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">¿Reiniciar Base de Datos para Nuevo Grupo?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Esta acción eliminará el historial, notas y faltas de los alumnos anteriores en <strong>Firebase Realtime Database</strong> y devolverá la sesión a la <strong>Sala de Espera</strong>.
              </p>
              <p className="text-[11px] text-amber-300 font-semibold mt-2">
                ✓ Tus preguntas del examen NO se borrarán. El nuevo grupo podrá entrar de inmediato.
              </p>
            </div>
            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsClearConfirmOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmClearDatabase}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 shadow-lg shadow-amber-600/30 transition-all flex items-center space-x-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Confirmar y Reiniciar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

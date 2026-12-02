import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Flame, 
  Award, 
  ArrowLeft, 
  FileSpreadsheet, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Layers, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Info,
  Check,
  X,
  Brain,
  Lightbulb,
  PieChart
} from 'lucide-react';
import { Question, StudentExamState, QuestionType } from '../types';
import { evaluateOpenAnswer } from '../services/openAnswerEvaluator';

interface ExamStatisticsViewProps {
  examTitle: string;
  questions: Question[];
  students: StudentExamState[];
  onExportExcel: () => void;
  onBackToProctor: () => void;
}

export interface QuestionAnalysis {
  questionNumber: number;
  question: Question;
  attemptsCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  successRate: number; // 0 - 100
  errorRate: number; // 0 - 100
  difficultyLevel: 'alta' | 'media' | 'baja';
  optionDistribution: Record<string, number>;
  mostCommonWrongAnswer?: string;
  mostCommonWrongCount?: number;
  studentsWhoFailed: { matricula: string; name: string; answerText: string }[];
  studentsWhoSucceeded: { matricula: string; name: string }[];
}

export const ExamStatisticsView: React.FC<ExamStatisticsViewProps> = ({
  examTitle,
  questions,
  students,
  onExportExcel,
  onBackToProctor
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'alta' | 'media' | 'baja'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'hardest' | 'easiest' | 'number'>('hardest');
  const [expandedQuestionIdx, setExpandedQuestionIdx] = useState<Record<number, boolean>>({});

  // Helper to evaluate a question for a student
  const evaluateAnswer = (q: Question, ans: any, manualOverride?: boolean): { isCorrect: boolean; text: string } => {
    if (ans === undefined || ans === null || ans === '') {
      return { isCorrect: false, text: 'Sin responder' };
    }

    if (q.type === 'opcion_multiple' && q.options) {
      const isCorrect = ans === q.correctAnswer;
      const text = typeof ans === 'number' && q.options[ans]
        ? `${String.fromCharCode(65 + ans)}) ${q.options[ans]}`
        : String(ans);
      return { isCorrect, text };
    }

    if (q.type === 'verdadero_falso') {
      const isCorrect = (ans === q.correctAnswer) ||
        (ans === 0 && (q.correctAnswer === 0 || q.correctAnswer === true || q.correctAnswer === 'Verdadero')) ||
        (ans === 1 && (q.correctAnswer === 1 || q.correctAnswer === false || q.correctAnswer === 'Falso')) ||
        (ans === true && (q.correctAnswer === 0 || q.correctAnswer === true)) ||
        (ans === false && (q.correctAnswer === 1 || q.correctAnswer === false));
      const label = (ans === 0 || ans === true || ans === 'Verdadero') ? 'Verdadero' : (ans === 1 || ans === false || ans === 'Falso') ? 'Falso' : String(ans);
      return { isCorrect, text: label };
    }

    if (q.type === 'relacionar' && q.pairs) {
      const matches: Record<string, string> = ans || {};
      let correctPairs = 0;
      q.pairs.forEach((p) => {
        if (matches[p.id] === p.right) correctPairs++;
      });
      const isCorrect = correctPairs === q.pairs.length;
      return { isCorrect, text: `${correctPairs}/${q.pairs.length} parejas correctas` };
    }

    if (q.type === 'abierta') {
      const isCorrect = evaluateOpenAnswer(ans, q, manualOverride);
      return { isCorrect, text: typeof ans === 'string' ? ans : 'Texto' };
    }

    return { isCorrect: false, text: String(ans) };
  };

  // Perform psychometric analysis for each question
  const analysisData = useMemo(() => {
    const list: QuestionAnalysis[] = [];
    const activeStudents = students.filter((s) => s.status !== 'not_started' && s.status !== 'waiting');
    // If no active students yet, consider all registered students
    const evaluatedGroup = activeStudents.length > 0 ? activeStudents : students;

    questions.forEach((q, idx) => {
      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;
      const optionDistribution: Record<string, number> = {};
      const wrongAnswerCounts: Record<string, number> = {};
      const studentsWhoFailed: { matricula: string; name: string; answerText: string }[] = [];
      const studentsWhoSucceeded: { matricula: string; name: string }[] = [];

      evaluatedGroup.forEach((st) => {
        const studentAns = st.answers ? st.answers[q.id] : undefined;
        if (studentAns === undefined || studentAns === null || studentAns === '') {
          unansweredCount++;
          return;
        }

        const evalResult = evaluateAnswer(q, studentAns, st.manualGrades?.[q.id]);

        // Record option distribution for multiple choice & V/F
        if (q.type === 'opcion_multiple' && typeof studentAns === 'number') {
          const letter = String.fromCharCode(65 + studentAns);
          optionDistribution[letter] = (optionDistribution[letter] || 0) + 1;
        } else if (q.type === 'verdadero_falso') {
          const optLabel = (studentAns === 0 || studentAns === true || studentAns === 'Verdadero') ? 'Verdadero' : 'Falso';
          optionDistribution[optLabel] = (optionDistribution[optLabel] || 0) + 1;
        }

        if (evalResult.isCorrect) {
          correctCount++;
          studentsWhoSucceeded.push({ matricula: st.matricula, name: st.fullName });
        } else {
          incorrectCount++;
          studentsWhoFailed.push({
            matricula: st.matricula,
            name: st.fullName,
            answerText: evalResult.text
          });
          wrongAnswerCounts[evalResult.text] = (wrongAnswerCounts[evalResult.text] || 0) + 1;
        }
      });

      const attemptsCount = correctCount + incorrectCount;
      const successRate = attemptsCount > 0 ? Math.round((correctCount / attemptsCount) * 100) : 0;
      const errorRate = 100 - successRate;

      // Difficulty level classification
      let difficultyLevel: 'alta' | 'media' | 'baja' = 'media';
      if (attemptsCount === 0) {
        difficultyLevel = 'media';
      } else if (successRate < 45) {
        difficultyLevel = 'alta'; // High difficulty / Hard
      } else if (successRate > 75) {
        difficultyLevel = 'baja'; // Low difficulty / Easy
      } else {
        difficultyLevel = 'media'; // Moderate
      }

      // Most common wrong answer (main distractor)
      let mostCommonWrongAnswer: string | undefined;
      let mostCommonWrongCount = 0;
      Object.entries(wrongAnswerCounts).forEach(([ansText, count]) => {
        if (count > mostCommonWrongCount) {
          mostCommonWrongCount = count;
          mostCommonWrongAnswer = ansText;
        }
      });

      list.push({
        questionNumber: idx + 1,
        question: q,
        attemptsCount,
        correctCount,
        incorrectCount,
        unansweredCount,
        successRate,
        errorRate,
        difficultyLevel,
        optionDistribution,
        mostCommonWrongAnswer,
        mostCommonWrongCount,
        studentsWhoFailed,
        studentsWhoSucceeded
      });
    });

    return list;
  }, [questions, students]);

  // Overall Global Statistics
  const overallStats = useMemo(() => {
    const totalQuestions = questions.length;
    const evaluatedStudents = students.filter((s) => s.status === 'submitted' || s.status === 'forced_submission_cheat' || s.status === 'in_progress');
    const submittedStudents = students.filter((s) => s.status === 'submitted' || s.status === 'forced_submission_cheat');

    const totalScores = evaluatedStudents.map((s) => s.score || 0);
    const avgScore = totalScores.length > 0 ? Math.round(totalScores.reduce((a, b) => a + b, 0) / totalScores.length) : 0;
    const maxScore = totalScores.length > 0 ? Math.max(...totalScores) : 0;
    const minScore = totalScores.length > 0 ? Math.min(...totalScores) : 0;
    const approvedCount = evaluatedStudents.filter((s) => (s.percentage || 0) >= 60).length;
    const passRate = evaluatedStudents.length > 0 ? Math.round((approvedCount / evaluatedStudents.length) * 100) : 0;

    // Hardest & Easiest questions
    const withAttempts = analysisData.filter((a) => a.attemptsCount > 0);
    const sortedByHardest = [...withAttempts].sort((a, b) => b.errorRate - a.errorRate || a.successRate - b.successRate);
    const sortedByEasiest = [...withAttempts].sort((a, b) => b.successRate - a.successRate);

    const hardestQuestion = sortedByHardest[0] || analysisData[0];
    const easiestQuestion = sortedByEasiest[0] || analysisData[analysisData.length - 1];

    const avgSuccess = withAttempts.length > 0
      ? Math.round(withAttempts.reduce((acc, q) => acc + q.successRate, 0) / withAttempts.length)
      : 0;

    // Topic breakdown
    const topicMap: Record<string, { totalSuccess: number; count: number }> = {};
    analysisData.forEach((q) => {
      const topic = q.question.topic || 'General';
      if (!topicMap[topic]) topicMap[topic] = { totalSuccess: 0, count: 0 };
      topicMap[topic].totalSuccess += q.successRate;
      topicMap[topic].count += 1;
    });

    const topicStats = Object.entries(topicMap).map(([topic, data]) => ({
      topic,
      avgSuccess: Math.round(data.totalSuccess / data.count),
      count: data.count
    })).sort((a, b) => a.avgSuccess - b.avgSuccess);

    return {
      totalQuestions,
      evaluatedCount: evaluatedStudents.length,
      submittedCount: submittedStudents.length,
      avgScore,
      maxScore,
      minScore,
      passRate,
      avgSuccess,
      hardestQuestions: sortedByHardest.slice(0, 3),
      easiestQuestions: sortedByEasiest.slice(0, 3),
      hardestQuestion,
      easiestQuestion,
      topicStats
    };
  }, [analysisData, questions, students]);

  // Filter and Sort questions
  const filteredQuestions = useMemo(() => {
    return analysisData
      .filter((item) => {
        if (difficultyFilter !== 'all' && item.difficultyLevel !== difficultyFilter) return false;
        if (typeFilter !== 'all' && item.question.type !== typeFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchText = item.question.question.toLowerCase();
          const matchTopic = (item.question.topic || '').toLowerCase();
          const matchNum = `p${item.questionNumber}`.toLowerCase();
          if (!matchText.includes(q) && !matchTopic.includes(q) && !matchNum.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'hardest') {
          return b.errorRate - a.errorRate || a.questionNumber - b.questionNumber;
        }
        if (sortBy === 'easiest') {
          return b.successRate - a.successRate || a.questionNumber - b.questionNumber;
        }
        return a.questionNumber - b.questionNumber;
      });
  }, [analysisData, difficultyFilter, typeFilter, searchQuery, sortBy]);

  const toggleExpand = (qNum: number) => {
    setExpandedQuestionIdx((prev) => ({
      ...prev,
      [qNum]: !prev[qNum]
    }));
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Compact Header */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2 text-[#1E3A5F] font-bold text-xs uppercase tracking-wider">
            <BarChart3 className="w-4 h-4" />
            <span>Estadísticas del Examen</span>
            <span className="text-stone-400">•</span>
            <span className="text-stone-500">{questions.length} reactivos</span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">{examTitle}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToProctor}
            className="px-3.5 py-2 rounded-xl font-bold text-xs text-slate-700 bg-[#F6F3EB] hover:bg-[#EAE4D7] border border-stone-200 transition-colors flex items-center space-x-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Monitor</span>
          </button>

          <button
            type="button"
            onClick={onExportExcel}
            className="px-3.5 py-2 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs transition-colors flex items-center space-x-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-white" />
            <span>Excel (.xlsx)</span>
          </button>
        </div>
      </div>

      {/* 4 Clean Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Acierto Promedio</span>
            <Brain className="w-4 h-4 text-[#1E3A5F]" />
          </div>
          <div className="text-2xl font-black text-[#1E3A5F]">{overallStats.avgSuccess}%</div>
          <p className="text-[11px] text-stone-500 mt-0.5">{overallStats.passRate}% con nota ≥ 60%</p>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-4 shadow-xs">
          <div className="flex items-center justify-between text-rose-700 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider flex items-center space-x-1">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>Más Difícil</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-bold">
              {overallStats.hardestQuestion ? `${overallStats.hardestQuestion.errorRate}% error` : 'N/A'}
            </span>
          </div>
          <div className="text-xl font-black text-rose-700">
            {overallStats.hardestQuestion ? `Pregunta #${overallStats.hardestQuestion.questionNumber}` : 'Sin datos'}
          </div>
          <p className="text-[11px] text-stone-500 mt-0.5 truncate">
            {overallStats.hardestQuestion ? overallStats.hardestQuestion.question.question : 'Aún sin intentos'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-emerald-200 p-4 shadow-xs">
          <div className="flex items-center justify-between text-emerald-700 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider flex items-center space-x-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Más Fácil</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
              {overallStats.easiestQuestion ? `${overallStats.easiestQuestion.successRate}% acierto` : 'N/A'}
            </span>
          </div>
          <div className="text-xl font-black text-emerald-700">
            {overallStats.easiestQuestion ? `Pregunta #${overallStats.easiestQuestion.questionNumber}` : 'Sin datos'}
          </div>
          <p className="text-[11px] text-stone-500 mt-0.5 truncate">
            {overallStats.easiestQuestion ? overallStats.easiestQuestion.question.question : 'Aún sin intentos'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Evaluados</span>
            <Users className="w-4 h-4 text-[#D49B38]" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {overallStats.evaluatedCount} <span className="text-xs font-semibold text-stone-500">alumnos</span>
          </div>
          <p className="text-[11px] text-stone-500 mt-0.5">{overallStats.submittedCount} entregas finalizadas</p>
        </div>
      </div>

      {/* Compact Filter & Questions Breakdown */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Resultados por Reactivo ({filteredQuestions.length})
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar pregunta..."
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-stone-300 rounded-xl text-xs text-slate-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#1E3A5F]"
              />
            </div>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as any)}
              className="bg-white border border-stone-300 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none"
            >
              <option value="all">Todas las dificultades</option>
              <option value="alta">Difíciles</option>
              <option value="media">Moderadas</option>
              <option value="baja">Fáciles</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-white border border-stone-300 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none"
            >
              <option value="all">Todos los tipos</option>
              <option value="opcion_multiple">Opción Múltiple</option>
              <option value="verdadero_falso">Verdadero / Falso</option>
              <option value="abierta">Abiertas</option>
              <option value="relacionar">Relacionar</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-stone-300 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none"
            >
              <option value="hardest">Más difíciles primero</option>
              <option value="easiest">Más fáciles primero</option>
              <option value="number">Orden del examen (#)</option>
            </select>
          </div>
        </div>

        {/* Simplified Question Rows */}
        <div className="space-y-2.5">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-8 bg-[#FAF8F4] rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-500">No se encontraron reactivos con los filtros aplicados.</p>
            </div>
          ) : (
            filteredQuestions.map((item) => {
              const isExpanded = Boolean(expandedQuestionIdx[item.questionNumber]);
              const diffBadge =
                item.difficultyLevel === 'alta'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : item.difficultyLevel === 'baja'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200';

              return (
                <div
                  key={item.questionNumber}
                  className="bg-[#FAF8F4] border border-stone-200 rounded-2xl p-3.5 space-y-2.5 hover:border-stone-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-start sm:items-center space-x-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[#1E3A5F] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        P{item.questionNumber}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">
                          {item.question.question}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-stone-600 border border-stone-200">
                            {item.question.type === 'opcion_multiple'
                              ? 'Opción Múltiple'
                              : item.question.type === 'verdadero_falso'
                              ? 'V/F'
                              : item.question.type === 'relacionar'
                              ? 'Relacionar'
                              : 'Abierta'}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${diffBadge}`}>
                            {item.successRate}% acierto
                          </span>
                          <span className="text-[11px] text-stone-500">
                            ✓ {item.correctCount} · ✗ {item.incorrectCount}
                            {item.unansweredCount > 0 ? ` · — ${item.unansweredCount}` : ''}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      <div className="w-28 bg-stone-200 h-2 rounded-full overflow-hidden flex">
                        <div className="bg-emerald-500 h-full" style={{ width: `${item.successRate}%` }} />
                        <div className="bg-rose-500 h-full" style={{ width: `${item.errorRate}%` }} />
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(item.questionNumber)}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white hover:bg-stone-100 text-[#1E3A5F] border border-stone-200 flex items-center space-x-1"
                      >
                        <span>{isExpanded ? 'Ocultar' : 'Detalle'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="pt-2.5 border-t border-stone-200 space-y-2.5 text-xs">
                      {item.question.type === 'opcion_multiple' && item.question.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                          {item.question.options.map((opt, oIdx) => {
                            const letter = String.fromCharCode(65 + oIdx);
                            const isCorrect = item.question.correctAnswer === oIdx;
                            const count = item.optionDistribution[letter] || 0;
                            const pct = item.attemptsCount > 0 ? Math.round((count / item.attemptsCount) * 100) : 0;
                            return (
                              <div
                                key={oIdx}
                                className={`p-2 rounded-xl text-[11px] border flex items-center justify-between ${
                                  isCorrect
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                                    : 'bg-white border-stone-200 text-stone-600'
                                }`}
                              >
                                <span className="truncate pr-1">
                                  {letter}) {opt}
                                </span>
                                <span className="font-mono font-bold shrink-0">
                                  {count} ({pct}%)
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {item.question.type === 'abierta' && item.question.referenceAnswer && (
                        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                          <span className="font-bold">Respuesta esperada:</span> {item.question.referenceAnswer}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        <div className="bg-white border border-rose-200 rounded-xl p-2.5 space-y-1">
                          <span className="font-bold text-rose-700 flex items-center space-x-1">
                            <X className="w-3.5 h-3.5" />
                            <span>Fallaron ({item.studentsWhoFailed.length})</span>
                          </span>
                          {item.studentsWhoFailed.length === 0 ? (
                            <p className="text-[11px] text-stone-400">Ninguno.</p>
                          ) : (
                            <div className="space-y-1 max-h-28 overflow-y-auto">
                              {item.studentsWhoFailed.map((st, sIdx) => (
                                <div key={sIdx} className="flex justify-between text-[11px] text-slate-700">
                                  <span>{st.name}</span>
                                  <span className="text-rose-600 font-mono truncate max-w-[130px]">{st.answerText}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="bg-white border border-emerald-200 rounded-xl p-2.5 space-y-1">
                          <span className="font-bold text-emerald-700 flex items-center space-x-1">
                            <Check className="w-3.5 h-3.5" />
                            <span>Acertaron ({item.studentsWhoSucceeded.length})</span>
                          </span>
                          {item.studentsWhoSucceeded.length === 0 ? (
                            <p className="text-[11px] text-stone-400">Ninguno.</p>
                          ) : (
                            <div className="space-y-1 max-h-28 overflow-y-auto">
                              {item.studentsWhoSucceeded.map((st, sIdx) => (
                                <div key={sIdx} className="text-[11px] text-slate-700">
                                  {st.name} <span className="text-stone-400 font-mono">({st.matricula})</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Question } from '../types';
import { CheckCircle2, Flame, ImageIcon, HelpCircle, ArrowRightLeft, AlignLeft, Check } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  currentAnswer: any;
  onAnswerChange: (questionId: string, answer: any) => void;
  disabled?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  currentAnswer,
  onAnswerChange,
  disabled = false
}) => {
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  // Type badge color and text
  const getTypeBadge = () => {
    switch (question.type) {
      case 'verdadero_falso':
        return { label: 'Verdadero o Falso', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
      case 'relacionar':
        return { label: 'Relacionar Columnas', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' };
      case 'abierta':
        return { label: 'Pregunta Abierta', color: 'bg-pink-500/20 text-pink-300 border-pink-500/30' };
      case 'opcion_multiple':
      default:
        return { label: 'Opción Múltiple', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' };
    }
  };

  const badge = getTypeBadge();

  return (
    <div className="bg-slate-800/90 rounded-3xl border border-slate-700 p-6 sm:p-8 shadow-xl">
      {/* Top Header: Topic, Points, Type */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center space-x-2">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${badge.color}`}>
            {badge.label}
          </span>
          <span className="text-xs text-slate-400 font-semibold">
            {question.topic}
          </span>
        </div>
        <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
          Valor: {question.points} pts
        </span>
      </div>

      {/* Question Text */}
      <h2 className="text-lg sm:text-xl font-bold text-white leading-relaxed mb-4">
        {questionNumber}. {question.question}
      </h2>

      {/* Chemical Formula / Subtitle (if present) */}
      {question.formula && (
        <div className="mb-6 p-3 bg-slate-900/90 rounded-2xl border border-slate-700/80 flex items-center justify-center">
          <span className="font-mono text-sm sm:text-base font-bold text-pink-400 tracking-wider">
            {question.formula}
          </span>
        </div>
      )}

      {/* Image Preview (if present) */}
      {question.imageUrl && (
        <div className="mb-6">
          <div className="relative group max-w-xl mx-auto rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
            <img
              src={question.imageUrl}
              alt="Material gráfico de la pregunta"
              className="w-full max-h-72 object-contain bg-slate-900 mx-auto transition-transform group-hover:scale-105 duration-300 cursor-pointer"
              onClick={() => setIsImageZoomed(true)}
              onError={(e) => {
                // If broken image, hide smoothly
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div
              onClick={() => setIsImageZoomed(true)}
              className="absolute bottom-2 right-2 px-2.5 py-1 bg-black/70 backdrop-blur-md rounded-lg text-[10px] text-white flex items-center space-x-1 cursor-pointer"
            >
              <ImageIcon className="w-3 h-3 text-pink-400" />
              <span>Clic para ampliar</span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TYPE 1: OPCION_MULTIPLE
          ======================================================== */}
      {question.type === 'opcion_multiple' && question.options && (
        <div className="space-y-3 mb-6">
          {question.options.map((opt, optIdx) => {
            // When options are randomized, map displayed position to original master index
            const originalIndex = (question as any).shuffledOptions
              ? (question as any).shuffledOptions[optIdx]?.originalIndex
              : optIdx;
            const isSelected = currentAnswer === originalIndex;
            const letter = String.fromCharCode(65 + optIdx);
            return (
              <button
                key={optIdx}
                type="button"
                disabled={disabled}
                onClick={() => onAnswerChange(question.id, originalIndex)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center space-x-3.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border-indigo-500 text-white shadow-md shadow-indigo-600/10 ring-1 ring-indigo-500'
                    : 'bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-900 hover:border-slate-600'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center font-mono shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {letter}
                </div>
                <span className="text-sm font-medium leading-snug flex-1">
                  {opt}
                </span>
                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* ========================================================
          TYPE: VERDADERO_FALSO
          ======================================================== */}
      {question.type === 'verdadero_falso' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* VERDADERO (Index 0 / true) */}
          {(() => {
            const isSelected = currentAnswer === 0 || currentAnswer === true || currentAnswer === 'Verdadero';
            return (
              <button
                type="button"
                disabled={disabled}
                onClick={() => onAnswerChange(question.id, 0)}
                className={`p-5 rounded-2xl border transition-all flex items-center justify-between space-x-3 text-left ${
                  isSelected
                    ? 'bg-emerald-600/30 border-emerald-500 text-white shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500'
                    : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:bg-slate-900 hover:border-emerald-500/40'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-xl font-bold flex items-center justify-center text-sm ${
                    isSelected ? 'bg-emerald-500 text-white' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    ✓
                  </div>
                  <div>
                    <span className="text-base font-black tracking-wide block">
                      VERDADERO
                    </span>
                    <span className="text-[11px] text-slate-400">
                      La afirmación es correcta
                    </span>
                  </div>
                </div>
                {isSelected && <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />}
              </button>
            );
          })()}

          {/* FALSO (Index 1 / false) */}
          {(() => {
            const isSelected = currentAnswer === 1 || currentAnswer === false || currentAnswer === 'Falso';
            return (
              <button
                type="button"
                disabled={disabled}
                onClick={() => onAnswerChange(question.id, 1)}
                className={`p-5 rounded-2xl border transition-all flex items-center justify-between space-x-3 text-left ${
                  isSelected
                    ? 'bg-rose-600/30 border-rose-500 text-white shadow-lg shadow-rose-500/20 ring-2 ring-rose-500'
                    : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:bg-slate-900 hover:border-rose-500/40'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-xl font-bold flex items-center justify-center text-sm ${
                    isSelected ? 'bg-rose-500 text-white' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    ✗
                  </div>
                  <div>
                    <span className="text-base font-black tracking-wide block">
                      FALSO
                    </span>
                    <span className="text-[11px] text-slate-400">
                      La afirmación es incorrecta
                    </span>
                  </div>
                </div>
                {isSelected && <CheckCircle2 className="w-6 h-6 text-rose-400 shrink-0" />}
              </button>
            );
          })()}
        </div>
      )}

      {/* ========================================================
          TYPE 2: ABIERTA (DESARROLLO O NUMÉRICA)
          ======================================================== */}
      {question.type === 'abierta' && (() => {
        const ref = (question.referenceAnswer || '').trim();
        const isNumericExpected = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(ref);
        return (
          <div className="mb-6 space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center">
                <AlignLeft className="w-3.5 h-3.5 mr-1.5 text-pink-400" />
                <span>{isNumericExpected ? 'Tu resultado numérico:' : 'Tu respuesta (texto o valor numérico):'}</span>
              </span>
              {isNumericExpected && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF3F8] text-[#1E3A5F] border border-[#1E3A5F]/20 normal-case">
                  Solo número (sin unidades)
                </span>
              )}
            </label>
            {isNumericExpected ? (
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    const str = String(currentAnswer || '').trim();
                    if (str.startsWith('-')) {
                      onAnswerChange(question.id, str.slice(1));
                    } else if (str.startsWith('+')) {
                      onAnswerChange(question.id, `-${str.slice(1)}`);
                    } else {
                      onAnswerChange(question.id, `-${str}`);
                    }
                  }}
                  title="Cambiar signo positivo / negativo"
                  className={`px-4 py-3.5 rounded-2xl border font-mono font-black text-lg transition-all shrink-0 ${
                    String(currentAnswer || '').trim().startsWith('-')
                      ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] shadow-sm'
                      : 'bg-[#F6F3EB] text-[#1E3A5F] border-stone-300 hover:bg-[#EAE4D7]'
                  }`}
                >
                  +/−
                </button>
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  disabled={disabled}
                  value={currentAnswer || ''}
                  onChange={(e) => onAnswerChange(question.id, e.target.value)}
                  placeholder="Ej. 4, -12, 50..."
                  className="w-full px-4 py-3.5 bg-slate-900/90 border border-slate-700 rounded-2xl text-white placeholder-slate-500 text-lg font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] transition-all"
                />
              </div>
            ) : (
              <textarea
                rows={4}
                disabled={disabled}
                value={currentAnswer || ''}
                onChange={(e) => onAnswerChange(question.id, e.target.value)}
                placeholder="Escribe aquí tu respuesta argumentada o el resultado numérico (ej. 42, 3.14, 18 g/mol)..."
                className="w-full p-4 bg-slate-900/90 border border-slate-700 rounded-2xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all leading-relaxed"
              />
            )}
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>
                {isNumericExpected
                  ? 'Ingresa únicamente el valor numérico correspondiente.'
                  : 'Se evaluará de acuerdo a los criterios pedagógicos del tema.'}
              </span>
              <span>{(currentAnswer || '').length} caracteres</span>
            </div>
          </div>
        );
      })()}

      {/* ========================================================
          TYPE 3: RELACIONAR COLUMNAS
          ======================================================== */}
      {question.type === 'relacionar' && question.pairs && (
        <div className="mb-6 space-y-4">
          <p className="text-xs text-slate-400">
            Selecciona la correspondencia adecuada para cada elemento de la columna izquierda:
          </p>

          <div className="space-y-3">
            {question.pairs.map((pair, idx) => {
              const studentMatches: Record<string, string> = currentAnswer || {};
              const currentPick = studentMatches[pair.id] || '';

              // Available right side options (sorted alphabetically so order is not identical to left column)
              const rightOptions = Array.from(new Set(question.pairs!.map((p) => p.right))).sort((a, b) => a.localeCompare(b));

              return (
                <div
                  key={pair.id}
                  className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {pair.left}
                    </span>
                  </div>

                  <div className="sm:w-1/2">
                    <select
                      disabled={disabled}
                      value={currentPick}
                      onChange={(e) => {
                        const updated = {
                          ...studentMatches,
                          [pair.id]: e.target.value
                        };
                        onAnswerChange(question.id, updated);
                      }}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">-- Seleccionar coincidencia --</option>
                      {rightOptions.map((optRight, rIdx) => (
                        <option key={rIdx} value={optRight}>
                          {optRight}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Image Zoom Modal */}
      {isImageZoomed && question.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md cursor-pointer"
          onClick={() => setIsImageZoomed(false)}
        >
          <div className="max-w-4xl max-h-[90vh] p-2 relative">
            <img
              src={question.imageUrl}
              alt="Imagen ampliada"
              className="max-h-[85vh] max-w-full object-contain rounded-2xl shadow-2xl"
            />
            <p className="text-center text-xs text-slate-400 mt-2">
              Haz clic en cualquier parte para cerrar
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Monitor, X } from 'lucide-react';
import type { WhiteboardPayload } from '../types';
import { SceneArtwork } from './SceneArtwork';

interface CentralWhiteboardProps {
  isOpen: boolean;
  payload: WhiteboardPayload;
  onClose: () => void;
}

export function WhiteboardVisualRenderer({ payload }: { payload: WhiteboardPayload }) {
  const cfg = payload.visualConfig || {};
  const shift = cfg.shiftDirection || 'right';

  switch (payload.visualType) {
    case 'kkp':
      return (
        <svg viewBox="0 0 380 220" className="w-full max-w-md mx-auto">
          <line x1="50" y1="22" x2="50" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="50" y1="185" x2="345" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <text x="16" y="26" fontSize="11" fontWeight="700" fill="#1e293b">Barang Modal</text>
          <text x="250" y="205" fontSize="11" fontWeight="700" fill="#1e293b">Barang Pengguna</text>
          {/* KKP0 */}
          <path d="M50 64 Q190 64 218 185" fill="none" stroke="#64748b" strokeWidth="3" />
          <text x="195" y="176" fontSize="11" fontWeight="800" fill="#475569">KKP₀</text>
          {/* KKP1 */}
          <path
            d={shift === 'left' ? 'M50 88 Q155 88 178 185' : 'M50 38 Q245 38 278 185'}
            fill="none"
            stroke="#059669"
            strokeWidth="3.5"
          />
          <text x={shift === 'left' ? 148 : 278} y="176" fontSize="11.5" fontWeight="800" fill="#047857">
            KKP₁
          </text>
          {/* Efficient & Inefficient points */}
          <circle cx="152" cy="88" r="5" fill="#4f46e5" />
          <text x="160" y="84" fontSize="10" fontWeight="700" fill="#312e81">Cekap</text>
          <circle cx="104" cy="145" r="5" fill="#e11d48" />
          <text x="112" y="148" fontSize="10" fontWeight="700" fill="#be123c">Tidak Cekap</text>
        </svg>
      );

    case 'equilibrium': {
      const target = cfg.curveTarget || 'demand';
      const dir = cfg.shiftDirection || 'none';
      const dx = dir === 'right' ? 48 : dir === 'left' ? -42 : 0;
      return (
        <svg viewBox="0 0 380 220" className="w-full max-w-md mx-auto">
          <line x1="50" y1="22" x2="50" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="50" y1="185" x2="345" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <text x="16" y="26" fontSize="11" fontWeight="700" fill="#1e293b">Harga / Nilai</text>
          <text x="275" y="205" fontSize="11" fontWeight="700" fill="#1e293b">Kuantiti</text>

          {/* Base DD & SS */}
          <line x1="85" y1="42" x2="275" y2="168" stroke="#2563eb" strokeWidth="3" />
          <text x="278" y="170" fontSize="11" fontWeight="800" fill="#2563eb">D₀D₀</text>
          <line x1="85" y1="168" x2="275" y2="42" stroke="#ea580c" strokeWidth="3" />
          <text x="278" y="45" fontSize="11" fontWeight="800" fill="#ea580c">S₀S₀</text>

          {/* Base E0 */}
          <line x1="50" y1="105" x2="180" y2="105" stroke="#94a3b8" strokeDasharray="4 3" />
          <line x1="180" y1="105" x2="180" y2="185" stroke="#94a3b8" strokeDasharray="4 3" />
          <circle cx="180" cy="105" r="5" fill="#0f172a" />
          <text x="186" y="101" fontSize="10.5" fontWeight="800" fill="#0f172a">E₀</text>
          <text x="30" y="109" fontSize="10" fontWeight="700" fill="#334155">P₀</text>
          <text x="175" y="200" fontSize="10" fontWeight="700" fill="#334155">Q₀</text>

          {/* Optional Shifted Curve */}
          {dx !== 0 && (target === 'demand' || target === 'both') && (
            <>
              <line x1={85 + dx} y1="42" x2={275 + dx} y2="168" stroke="#4f46e5" strokeWidth="3" strokeDasharray="6 3" />
              <text x={278 + dx} y="162" fontSize="11" fontWeight="800" fill="#4338ca">D₁D₁</text>
            </>
          )}
          {dx !== 0 && (target === 'supply' || target === 'both') && (
            <>
              <line x1={85 + dx} y1="168" x2={275 + dx} y2="42" stroke="#059669" strokeWidth="3" strokeDasharray="6 3" />
              <text x={278 + dx} y="56" fontSize="11" fontWeight="800" fill="#047857">S₁S₁</text>
            </>
          )}
        </svg>
      );
    }

    case 'elasticity': {
      const elType = cfg.elasticityType || 'elastic';
      return (
        <svg viewBox="0 0 380 220" className="w-full max-w-md mx-auto">
          <line x1="50" y1="22" x2="50" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="50" y1="185" x2="345" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <text x="16" y="26" fontSize="11" fontWeight="700" fill="#1e293b">Harga</text>
          <text x="275" y="205" fontSize="11" fontWeight="700" fill="#1e293b">Kuantiti</text>
          {elType === 'elastic' ? (
            <>
              <line x1="75" y1="75" x2="305" y2="128" stroke="#2563eb" strokeWidth="3.5" />
              <text x="255" y="95" fontSize="11.5" fontWeight="800" fill="#1d4ed8">Anjal (Keluk Landai, Ed &gt; 1)</text>
            </>
          ) : elType === 'inelastic' ? (
            <>
              <line x1="145" y1="35" x2="215" y2="172" stroke="#e11d48" strokeWidth="3.5" />
              <text x="210" y="95" fontSize="11.5" fontWeight="800" fill="#be123c">Tak Anjal (Keluk Curam, Ed &lt; 1)</text>
            </>
          ) : (
            <>
              <path d="M90 38 Q140 135 295 162" fill="none" stroke="#059669" strokeWidth="3.5" />
              <text x="195" y="95" fontSize="11.5" fontWeight="800" fill="#047857">Anjal Satu (Ed = 1)</text>
            </>
          )}
        </svg>
      );
    }

    case 'budget':
    case 'cost_output':
      return (
        <svg viewBox="0 0 380 220" className="w-full max-w-md mx-auto">
          <line x1="50" y1="22" x2="50" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="50" y1="185" x2="345" y2="185" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="82" y="88" width="54" height="97" rx="6" fill="#10b981" />
          <rect x="164" y="56" width="54" height="129" rx="6" fill="#4f46e5" />
          <rect x="246" y="108" width="54" height="77" rx="6" fill="#f59e0b" />
          <text x="109" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">Hasil (T)</text>
          <text x="191" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">Belanja (G)</text>
          <text x="273" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">Baki / KDNK</text>
        </svg>
      );

    case 'concept_map': {
      const labels = cfg.labels && cfg.labels.length > 0 ? cfg.labels.slice(0, 3) : ['Fakta', 'Huraian', 'Contoh'];
      const xs = [85, 190, 295];
      return (
        <svg viewBox="0 0 380 210" className="w-full max-w-md mx-auto">
          {labels.map((_, idx) => (
            <line key={idx} x1="190" y1="54" x2={xs[idx]} y2="122" stroke="#6366f1" strokeWidth="2.5" />
          ))}
          <rect x="100" y="16" width="180" height="38" rx="10" fill="#4f46e5" />
          <text x="190" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
            {payload.title.slice(0, 24)}
          </text>
          {labels.map((lbl, idx) => (
            <g key={idx}>
              <rect x={xs[idx] - 46} y="122" width="92" height="52" rx="10" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
              <text x={xs[idx]} y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e1b4b">
                {lbl.slice(0, 14)}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'image_scene':
      return <SceneArtwork sceneKey={cfg.sceneKey || 'market'} className="w-full max-w-md h-48 mx-auto" />;

    case 'none':
    default:
      return (
        <div className="bg-indigo-50 rounded-2xl p-6 text-center border border-indigo-100 text-sm text-indigo-900">
          Gunakan ruang papan putih ini untuk merujuk nota ringkas dan rumus ekonomi di sebelah.
        </div>
      );
  }
}

export function CentralWhiteboard({ isOpen, payload, onClose }: CentralWhiteboardProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Papan Putih Visual Interaktif"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border-2 border-indigo-200 shadow-2xl">
        {/* Whiteboard Header */}
        <div className="sticky top-0 bg-indigo-950 text-white px-5 py-4 flex items-center justify-between gap-3 rounded-t-3xl">
          <div className="flex items-center gap-2.5">
            <Monitor className="w-5 h-5 text-amber-300" />
            <h2 className="font-display font-bold text-base sm:text-lg">
              Papan Putih Cikgu Digital — {payload.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Papan Putih"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Whiteboard Canvas & Notes */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <WhiteboardVisualRenderer payload={payload} />
          </div>

          {payload.formula && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 font-mono-num text-sm font-bold text-amber-950 text-center">
              Rumus: {payload.formula}
            </div>
          )}

          {payload.summaryPoints.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-display font-bold text-sm text-slate-900">
                Nota Ringkas di Papan Putih:
              </h3>
              <ul className="space-y-1.5">
                {payload.summaryPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-xl px-3.5 py-2 border border-slate-200"
                  >
                    {idx + 1}. {pt}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

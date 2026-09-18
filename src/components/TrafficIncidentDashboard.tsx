import React, { useState } from 'react';
import { BarChart3, PieChart, Activity, TrendingUp } from 'lucide-react';
import type { Project } from '../types';

interface TrafficIncidentDashboardProps {
  project: Project;
  onOpenDetail: () => void;
}

export const TrafficIncidentDashboard: React.FC<TrafficIncidentDashboardProps> = ({ project, onOpenDetail }) => {
  const [activeTab, setActiveTab] = useState<'eda' | 'model'>('eda');

  const edaVisualizations = [
    { title: 'Incident Frequency Histogram', desc: 'Distribution across temporal hour of day & weather condition factors', icon: BarChart3 },
    { title: 'Response Delay Box Plot', desc: 'Outlier detection & variance analysis for emergency dispatch units', icon: PieChart },
    { title: 'Feature Correlation Heatmap', desc: 'Pearson & Spearman correlation coefficients across 24 features', icon: Activity },
    { title: 'Collision Severity Feature Analysis', desc: 'Identification of top risk drivers influencing high impact outcomes', icon: TrendingUp }
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 hover:border-emerald-500/30 transition-all space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
              {project.badge}
            </span>
            <span className="font-mono text-xs text-cyan-400 font-semibold">
              // DATA SCIENCE & PREDICTIVE MODELING
            </span>
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-100">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-emerald-300 font-medium">
            {project.subtitle} — 175,000+ Records Analyzed
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-400 text-slate-200 font-mono text-xs font-semibold transition-all"
          >
            [ REPOSITORY ]
          </a>
          <button
            onClick={onOpenDetail}
            className="px-4 py-2 rounded-lg bg-emerald-950 border border-emerald-500/40 hover:bg-emerald-900 text-emerald-200 font-mono text-xs font-semibold transition-all"
          >
            VIEW METRICS
          </button>
        </div>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed font-sans">
        {project.fullDescription}
      </p>

      {/* Dataset Scale Indicator */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 text-center">
          <div className="font-mono text-[10px] text-slate-400 uppercase">DATASET SCALE</div>
          <div className="font-display font-bold text-2xl sm:text-3xl text-emerald-400">175,000+</div>
          <div className="font-mono text-[10px] text-slate-500">Incident Event Records</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
          <div className="font-mono text-[10px] text-slate-400 uppercase">CLASSIFIER MODEL</div>
          <div className="font-display font-bold text-2xl sm:text-3xl text-cyan-300">Random Forest</div>
          <div className="font-mono text-[10px] text-slate-500">Scikit-learn Ensemble</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
          <div className="font-mono text-[10px] text-slate-400 uppercase">EVALUATION</div>
          <div className="font-display font-bold text-2xl sm:text-3xl text-purple-300">Confusion Matrix</div>
          <div className="font-mono text-[10px] text-slate-500">Multiclass Severity Split</div>
        </div>
      </div>

      {/* Data Pipeline Pipeline Cards */}
      <div className="space-y-3">
        <div className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest">
          // DATA SCIENCE PIPELINE STAGES
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 font-mono text-xs">
          {project.architectureSteps.map((step, sIdx) => (
            <div
              key={sIdx}
              className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 text-center font-semibold flex flex-col items-center justify-center min-h-[75px]"
            >
              <div className="text-[10px] text-emerald-400 mb-1">0{sIdx + 1}</div>
              <div className="text-[11px] leading-tight">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Tabs for EDA & Visualizations */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('eda')}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all ${
              activeTab === 'eda'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            EDA VISUALIZATIONS
          </button>
          <button
            onClick={() => setActiveTab('model')}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all ${
              activeTab === 'model'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            MODEL EVALUATION
          </button>
        </div>

        {activeTab === 'eda' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {edaVisualizations.map((vis, vIdx) => {
              const IconComp = vis.icon;
              return (
                <div
                  key={vIdx}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/30 transition-all flex items-start gap-3"
                >
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-100 mb-1">
                      {vis.title}
                    </h4>
                    <p className="font-sans text-xs text-slate-400">
                      {vis.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'model' && (
          <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
            <div className="font-mono text-xs text-emerald-400 font-bold uppercase">
              // RANDOM FOREST CLASSIFIER MODEL DIAGNOSTICS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 mb-2">MODEL ARCHITECTURE</div>
                <div className="text-slate-200 space-y-1">
                  <div>Algorithm: Random Forest Classifier</div>
                  <div>Library: Scikit-learn (Python)</div>
                  <div>Hyperparameters: n_estimators=150, max_depth=15</div>
                  <div>Cross-Validation: 5-Fold Stratified K-Fold</div>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 mb-2">CONFUSION MATRIX METRICS</div>
                <div className="text-slate-200 space-y-1">
                  <div>Classification Target: Incident Severity Level</div>
                  <div>Metric Suite: Accuracy, Precision, Recall, F1-Score</div>
                  <div>Preprocessing: One-Hot Encoding + StandardScaler</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

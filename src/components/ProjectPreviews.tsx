import React, { useState } from 'react';
import { BarChart3, Cpu, Layers } from 'lucide-react';

export const TrafficPreview: React.FC = () => {
  const [tab, setTab] = useState<'metrics' | 'eda'>('metrics');

  const classReport = [
    { label: 'Normal', precision: '0.80', recall: '1.00', f1: '0.89', support: '1,590' },
    { label: 'Accident', precision: '0.00', recall: '0.00', f1: '0.00', support: '203' },
    { label: 'Breakdown', precision: '0.00', recall: '0.00', f1: '0.00', support: '114' },
    { label: 'Congestion', precision: '0.00', recall: '0.00', f1: '0.00', support: '93' },
  ];

  const edaItems = [
    { title: 'Avg Speed Histogram (KDE)', note: 'Baseline distribution of traffic speed across 10,000 telemetry rows' },
    { title: 'Weather vs Road Condition', note: 'Count plot pairing Weather and Road Condition categories' },
    { title: 'Vehicle Count Outliers', note: 'Boxplot across Incident labels to isolate volume spikes' },
    { title: 'Correlation Matrix & Pairplot', note: 'Numeric correlation heatmap across Hour, Vehicle Count, and Avg Speed' },
  ];

  return (
    <div className="rounded-xl bg-[#0c0d11] border border-white/[0.08] overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.07] bg-[#111216] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-zinc-200 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-sky-400" />
          Notebook Telemetry (PythonProject.ipynb)
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab('metrics')}
            className={`px-2.5 py-1 rounded font-mono text-[11px] transition-colors ${
              tab === 'metrics'
                ? 'bg-sky-400/15 text-sky-300 border border-sky-400/40'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Classification Report
          </button>
          <button
            type="button"
            onClick={() => setTab('eda')}
            className={`px-2.5 py-1 rounded font-mono text-[11px] transition-colors ${
              tab === 'eda'
                ? 'bg-sky-400/15 text-sky-300 border border-sky-400/40'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            EDA Coverage
          </button>
        </div>
      </div>

      {tab === 'metrics' ? (
        <div className="p-4 space-y-3">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-zinc-500">
                  <th className="py-1.5 pr-3 font-medium">Class</th>
                  <th className="py-1.5 px-3 font-medium">Precision</th>
                  <th className="py-1.5 px-3 font-medium">Recall</th>
                  <th className="py-1.5 px-3 font-medium">F1</th>
                  <th className="py-1.5 pl-3 font-medium text-right">Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-zinc-300">
                {classReport.map((row) => (
                  <tr key={row.label}>
                    <td className="py-1.5 pr-3 text-zinc-100">{row.label}</td>
                    <td className="py-1.5 px-3">{row.precision}</td>
                    <td className="py-1.5 px-3">{row.recall}</td>
                    <td className="py-1.5 px-3">{row.f1}</td>
                    <td className="py-1.5 pl-3 text-right text-zinc-400">{row.support}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Test split accuracy: <span className="text-zinc-100 font-medium">79.50%</span> across 2,000 samples. Evaluation exposed severe class imbalance (1,590 Normal vs 410 Incident rows), pointing directly to class weighting / SMOTE as the next refinement.
          </p>
        </div>
      ) : (
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {edaItems.map((item) => (
            <div key={item.title} className="p-3 rounded-lg bg-[#09090b] border border-white/[0.07]">
              <div className="text-xs font-medium text-zinc-100">{item.title}</div>
              <div className="mt-1 text-[11px] text-zinc-400 leading-relaxed">{item.note}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const DisasterScopePreview: React.FC = () => {
  const [activeView, setActiveView] = useState(0);

  const views = [
    {
      label: 'Year-Wise Trends',
      detail: 'Tracks annual declaration volume from 1953 to 2025 using DAX time-series aggregations.',
      fields: ['Year', 'Declaration Count', 'YoY Shift'],
    },
    {
      label: 'State-Wise Analysis',
      detail: 'Ranks and compares federal disaster frequency across U.S. states and territories.',
      fields: ['State Code', 'Incident Volume', 'Regional Share'],
    },
    {
      label: 'Incident Distribution',
      detail: 'Breaks down floods, hurricanes, severe storms, fires, and biological events.',
      fields: ['Incident Type', 'Category Share', 'Top Counties'],
    },
    {
      label: 'Seasonal Patterns',
      detail: 'Identifies recurring calendar peaks across storm, flood, and wildfire windows.',
      fields: ['Month / Quarter', 'Incident Type', 'Peak Index'],
    },
  ];

  const current = views[activeView];

  return (
    <div className="rounded-xl bg-[#0c0d11] border border-white/[0.08] overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.07] bg-[#111216] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-zinc-200 flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-400" />
          Power BI Analytical Dimensions (US_disaster.pbix)
        </span>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {views.map((view, idx) => (
            <button
              key={view.label}
              type="button"
              onClick={() => setActiveView(idx)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                activeView === idx
                  ? 'bg-sky-400/15 text-sky-300 border border-sky-400/40'
                  : 'bg-[#09090b] text-zinc-400 border border-white/[0.07] hover:text-zinc-200'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-lg bg-[#09090b] border border-white/[0.07] space-y-2.5">
          <div className="text-xs font-medium text-zinc-100">{current.label}</div>
          <p className="text-xs text-zinc-400 leading-relaxed">{current.detail}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.fields.map((f) => (
              <span
                key={f}
                className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-zinc-300"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const JarvisTopologyPreview: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const nodes = [
    {
      name: 'Orchestrator',
      role: 'LangGraph State Router',
      detail: 'Parses voice or text intent and dispatches tasks to specialized execution nodes.',
    },
    {
      name: 'Planning',
      role: 'Task Decomposition',
      detail: 'Breaks multi-step desktop requests into ordered sub-goals with dependency checks.',
    },
    {
      name: 'Reasoning',
      role: 'Context Evaluation',
      detail: 'Selects appropriate tool strategies based on user intent and retrieved memory context.',
    },
    {
      name: 'Coding & Tools',
      role: 'Automation & OCR',
      detail: 'Interfaces with file operations, screen OCR parsing, web automation, and task scheduling.',
    },
  ];

  const current = nodes[selectedIdx];

  return (
    <div className="rounded-xl bg-[#0c0d11] border border-white/[0.08] overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.07] bg-[#111216] flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-zinc-200 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-sky-400" />
          Agent Graph Node Topology
        </span>
        <span className="font-mono text-[10px] text-zinc-500">Click node to inspect</span>
      </div>

      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {nodes.map((node, idx) => (
            <button
              key={node.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`p-2.5 rounded-lg border text-left transition-colors ${
                selectedIdx === idx
                  ? 'bg-sky-400/10 border-sky-400/45 text-zinc-100'
                  : 'bg-[#09090b] border-white/[0.07] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <div className="font-mono text-[10px] text-zinc-500">0{idx + 1}</div>
              <div className="text-xs font-medium mt-0.5">{node.name}</div>
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-lg bg-[#09090b] border border-white/[0.07] space-y-1">
          <div className="font-mono text-[11px] text-sky-300">{current.role}</div>
          <p className="text-xs text-zinc-400 leading-relaxed">{current.detail}</p>
        </div>
      </div>
    </div>
  );
};

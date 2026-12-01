import React, { useMemo, useState } from 'react';
import { Braces, CheckCircle2, AlertCircle } from 'lucide-react';

type DocPreset = 'invoice' | 'email' | 'job';

interface PresetSample {
  id: DocPreset;
  label: string;
  text: string;
  schemaCode: string;
}

const PRESETS: PresetSample[] = [
  {
    id: 'invoice',
    label: 'Invoice',
    text: 'Invoice #INV-2048 issued by Northstar Cloud Services on 2026-08-14 to Anubhav Tripathi (billing@northstar.io). Total amount due: $420.50 USD. Status: PAID.',
    schemaCode: `class InvoiceSchema(BaseModel):
    document_type: Literal["invoice"]
    invoice_id: Optional[str]
    vendor: str
    issue_date: Optional[str]
    amount: Optional[str]
    contact_email: Optional[EmailStr]
    status: str`,
  },
  {
    id: 'email',
    label: 'Email',
    text: 'From: Priya Nair <priya.nair@engineering-team.org> | Date: 2026-09-02 | Subject: Backend Internship Interview Follow-up. Hi Anubhav, please share your GitHub repository and confirm availability for Thursday at 11:00 AM IST.',
    schemaCode: `class EmailSchema(BaseModel):
    document_type: Literal["email"]
    sender_name: Optional[str]
    sender_email: Optional[EmailStr]
    date: Optional[str]
    subject: str
    action_items: list[str]`,
  },
  {
    id: 'job',
    label: 'Job Post',
    text: 'Role: Software Engineering Intern at Vertex Data Systems (Bengaluru / Hybrid). Skills required: Python, C++, SQL, Git, and REST APIs. Apply via careers@vertexdata.dev before 2026-10-15.',
    schemaCode: `class JobPostSchema(BaseModel):
    document_type: Literal["job_post"]
    role_title: str
    company: str
    skills_detected: list[str]
    deadline: Optional[str]
    apply_email: Optional[EmailStr]`,
  },
];

const KNOWN_SKILLS = [
  'Python',
  'C++',
  'Java',
  'JavaScript',
  'SQL',
  'MySQL',
  'Git',
  'Streamlit',
  'Pydantic',
  'Power BI',
  'REST APIs',
  'LLMs',
];

function extractStructuredPreview(docType: DocPreset, rawText: string) {
  const text = rawText.trim();
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const dateMatch = text.match(/\b\d{4}-\d{2}-\d{2}\b/);
  const amountMatch = text.match(/[$₹€]\s?\d[\d,]*(?:\.\d{2})?(?:\s?(?:USD|INR|EUR))?/i);
  const invoiceIdMatch = text.match(/(?:Invoice\s*#?|#)([A-Z]+-\d+|\d{3,})/i);

  if (docType === 'invoice') {
    const vendorMatch = text.match(/by\s+([A-Za-z0-9\s.&-]+?)(?:\s+on|\s+to|\.|,|$)/i);
    const statusMatch = text.match(/Status:\s*([A-Za-z]+)/i);
    const payload = {
      document_type: 'invoice',
      invoice_id: invoiceIdMatch ? invoiceIdMatch[1] : null,
      vendor: vendorMatch ? vendorMatch[1].trim() : 'Unresolved Vendor',
      issue_date: dateMatch ? dateMatch[0] : null,
      amount: amountMatch ? amountMatch[0].trim() : null,
      contact_email: emailMatch ? emailMatch[0] : null,
      status: statusMatch ? statusMatch[1].toUpperCase() : 'UNSPECIFIED',
    };
    const valid = Boolean(text.length > 10 && (payload.invoice_id || payload.amount || payload.contact_email));
    return { payload, valid };
  }

  if (docType === 'email') {
    const senderMatch = text.match(/From:\s*([^<|\n]+)/i);
    const subjectMatch = text.match(/Subject:\s*([^.\n]+)/i);
    const actions: string[] = [];
    if (/github|repository/i.test(text)) actions.push('Share GitHub repository');
    if (/confirm|availability|schedule/i.test(text)) actions.push('Confirm meeting availability');
    if (actions.length === 0 && text.length > 0) actions.push('Review message body');

    const payload = {
      document_type: 'email',
      sender_name: senderMatch ? senderMatch[1].trim() : null,
      sender_email: emailMatch ? emailMatch[0] : null,
      date: dateMatch ? dateMatch[0] : null,
      subject: subjectMatch ? subjectMatch[1].trim() : 'General Inquiry',
      action_items: actions,
    };
    return { payload, valid: Boolean(text.length > 10 && (payload.sender_email || subjectMatch)) };
  }

  const roleMatch = text.match(/Role:\s*([^(\n|at]+?)(?:\s+at|\s*\(|$)/i);
  const companyMatch = text.match(/\bat\s+([A-Za-z0-9\s.&-]+?)(?:\s*\(|\.|,|$)/i);
  const detectedSkills = KNOWN_SKILLS.filter((skill) =>
    new RegExp(`\\b${skill.replace(/[+]/g, '\\+')}\\b`, 'i').test(text)
  );

  const payload = {
    document_type: 'job_post',
    role_title: roleMatch ? roleMatch[1].trim() : 'Software Role',
    company: companyMatch ? companyMatch[1].trim() : 'Unspecified Organization',
    skills_detected: detectedSkills,
    deadline: dateMatch ? dateMatch[0] : null,
    apply_email: emailMatch ? emailMatch[0] : null,
  };
  return { payload, valid: Boolean(text.length > 10 && (detectedSkills.length > 0 || roleMatch)) };
}

export const JSONGeniePreview: React.FC = () => {
  const [presetId, setPresetId] = useState<DocPreset>('invoice');
  const [inputText, setInputText] = useState<string>(PRESETS[0].text);
  const [viewMode, setViewMode] = useState<'json' | 'schema'>('json');

  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const { payload, valid } = useMemo(
    () => extractStructuredPreview(presetId, inputText),
    [presetId, inputText]
  );

  const handleSelectPreset = (preset: PresetSample) => {
    setPresetId(preset.id);
    setInputText(preset.text);
  };

  return (
    <div className="rounded-xl bg-[#0c0d11] border border-white/[0.08] overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 py-3 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-3 bg-[#111216]">
        <div className="flex items-center gap-2">
          <Braces className="w-4 h-4 text-sky-400" />
          <span className="font-mono text-xs font-medium text-zinc-200">
            Interactive Rule-Based Extraction Preview
          </span>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Sample document types">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                presetId === preset.id
                  ? 'bg-sky-400/15 text-sky-300 border border-sky-400/40'
                  : 'text-zinc-400 hover:text-zinc-200 border border-transparent hover:bg-white/[0.04]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.07]">
        {/* Input */}
        <div className="p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="json-genie-preview-input"
              className="font-mono text-[11px] uppercase tracking-wider text-zinc-400"
            >
              Unstructured Input (Editable)
            </label>
            <button
              type="button"
              onClick={() => setInputText(activePreset.text)}
              className="font-mono text-[11px] text-zinc-500 hover:text-sky-300 transition-colors"
            >
              Reset sample
            </button>
          </div>
          <textarea
            id="json-genie-preview-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={6}
            className="w-full rounded-lg bg-[#09090b] border border-white/[0.08] focus:border-sky-400/60 focus:outline-none p-3 text-xs sm:text-sm text-zinc-200 leading-relaxed resize-none font-sans"
            placeholder="Type or edit sample text to test deterministic extraction..."
          />
          <p className="text-[11px] text-zinc-500">
            Mirrors the offline rule-based extractor in <code className="text-zinc-300">extractors.py</code>. Use the live Streamlit demo for Groq Llama 3.3 extraction and custom schemas.
          </p>
        </div>

        {/* Output */}
        <div className="p-4 space-y-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setViewMode('json')}
                className={`px-2 py-0.5 rounded font-mono text-[11px] transition-colors ${
                  viewMode === 'json'
                    ? 'bg-white/[0.08] text-zinc-100'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                JSON Output
              </button>
              <button
                type="button"
                onClick={() => setViewMode('schema')}
                className={`px-2 py-0.5 rounded font-mono text-[11px] transition-colors ${
                  viewMode === 'schema'
                    ? 'bg-white/[0.08] text-zinc-100'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Pydantic Model
              </button>
            </div>

            <span
              className={`inline-flex items-center gap-1 font-mono text-[11px] ${
                valid ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {valid ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Schema Matched
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5" />
                  Partial Fields
                </>
              )}
            </span>
          </div>

          <pre className="rounded-lg bg-[#09090b] border border-white/[0.08] p-3 font-mono text-xs text-sky-200/95 overflow-x-auto leading-relaxed min-h-[156px]">
            {viewMode === 'json' ? JSON.stringify(payload, null, 2) : activePreset.schemaCode}
          </pre>
        </div>
      </div>
    </div>
  );
};

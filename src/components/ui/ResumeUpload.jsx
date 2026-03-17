import { FileUp } from 'lucide-react'

export default function ResumeUpload({ resumeName = 'Resume.pdf' }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        Resume Upload
      </span>

      <div className="flex min-h-[120px] flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center">
        
        <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
          <FileUp className="h-6 w-6 text-emerald-700" />
        </div>

        <p className="mt-4 text-sm font-medium text-slate-800">
          Upload your resume
        </p>

        {/* ✅ Fixed line (removed unwanted text) */}
        <p className="mt-1 text-sm text-slate-500">
          PDF or DOC format
        </p>

        <div className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
          {resumeName}
        </div>
      </div>
    </label>
  )
}
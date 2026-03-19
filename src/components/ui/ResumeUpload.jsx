import { FileUp } from 'lucide-react'

export default function ResumeUpload({ resumeName, onFileChange }) {

  const handleFileChange = (e) => {
    const file = e.target.files[0]

    console.log("Selected file:", file) // ✅ DEBUG

    if (!file) return

    onFileChange(file) // ✅ SEND FILE TO PARENT
  }

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        Resume Upload
      </span>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        id="resumeUpload"
        className="hidden"
      />

      <label
        htmlFor="resumeUpload"
        className="flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center"
      >
        <FileUp className="h-6 w-6 text-emerald-700" />

        <p className="mt-4 text-sm font-medium text-slate-800">
          Upload your resume
        </p>

        <p className="mt-1 text-sm text-slate-500">
          PDF or DOC format
        </p>

        <div className="mt-4 text-sm text-green-600">
          {resumeName || "No file selected"}
        </div>
      </label>
    </label>
  )
}
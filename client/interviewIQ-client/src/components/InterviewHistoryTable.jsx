import { History } from "lucide-react";

const scoreBadge = (score) =>
  score >= 8
    ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
    : score >= 6
    ? "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
    : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200";

const commsBadge = (score) =>
  score >= 4
    ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
    : score >= 3
    ? "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
    : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200";

const difficultyBadge = (difficulty) => {
  switch (difficulty) {
    case "Easy":
      return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200";
    case "Medium":
      return "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200";
    case "Hard":
      return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200";
    default:
      return "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200";
  }
};

export default function InterviewHistoryTable({ Interview }) {
  const hasData = Interview && Interview.length > 0;

  return (
    <div className="flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2976DD]/10 text-[#2976DD]">
          <History size={18} strokeWidth={2.2} />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800">
            Interview History
          </h3>
          <p className="text-xs text-slate-500">
            All your past interview sessions
          </p>
        </div>
      </div>

      {!hasData ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center">
          <History size={28} className="mb-2 text-slate-300" strokeWidth={1.5} />
          <p className="text-sm font-medium text-slate-500">
            No interviews yet
          </p>
          <p className="text-xs text-slate-400">
            Completed sessions will show up here
          </p>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Sq.no</th>
                <th className="px-4 py-3">Stack</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Technical</th>
                <th className="px-4 py-3">Communication</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Interview.map((r, i) => {
                const duration =
                  r.startedAt && r.endedAt
                    ? `${Math.round(
                        (new Date(r.endedAt) - new Date(r.startedAt)) / 60000
                      )} min`
                    : "-";

                return (
                  <tr
                    key={r._id}
                    className="group transition-colors hover:bg-blue-50/40"
                  >
                    <td className="px-4 py-3 text-slate-400">{i + 1}</td>

                    <td className="px-4 py-3 font-medium text-slate-800">
                      {r.stack}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${difficultyBadge(
                          r.difficultyLevel
                        )}`}
                      >
                        {r.difficultyLevel}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-slate-600">
                      {new Date(r.startedAt).toLocaleDateString("en-GB")}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${scoreBadge(
                          r.technicalScore
                        )}`}
                      >
                        {r.technicalScore}/10
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${commsBadge(
                          r.communicationScore
                        )}`}
                      >
                        {r.communicationScore}/5
                      </span>
                    </td>

                    <td className="px-4 py-3 text-slate-600">{duration}</td>

                    <td className="px-4 py-3 text-right">
                      <button
                        className="inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-medium text-[#2976DD] opacity-70 transition-all hover:bg-blue-50 hover:opacity-100 group-hover:opacity-100"
                        onClick={() => console.log(r)}
                      >
                        View
                        <svg
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
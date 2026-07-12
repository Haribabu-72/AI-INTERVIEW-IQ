import { Pie, PieChart, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { PieChart as PieIcon } from "lucide-react";

export default function SkillsChart({ Interview }) {
  const lastInterview = Interview?.[Interview.length - 1];
  const strongCount = lastInterview?.strongAreas?.length || 0;
  const weakCount = lastInterview?.weakAreas?.length || 0;
  const hasData = strongCount + weakCount > 0;

  const data = [
    { name: "Strong Areas", value: strongCount },
    { name: "Weak Areas", value: weakCount },
  ];

  return (
    <div className="flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-2 flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2976DD]/10 text-[#2976DD]">
          <PieIcon size={18} strokeWidth={2.2} />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800">
            Skills Breakdown
          </h3>
          <p className="text-xs text-slate-500">
            Distribution of last evaluated skills
          </p>
        </div>
      </div>

      {!hasData ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
          <PieIcon size={26} className="mb-2 text-slate-300" strokeWidth={1.5} />
          <p className="text-sm font-medium text-slate-500">No skill data yet</p>
          <p className="text-xs text-slate-400">
            Finish an interview to see your breakdown
          </p>
        </div>
      ) : (
        <div className="min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="58%"
                outerRadius="82%"
                paddingAngle={3}
                cornerRadius={6}
                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.name === "Strong Areas" ? "#10b981" : "#f43f5e"}
                    stroke="white"
                    strokeWidth={3}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                  fontSize: 12,
                }}
                formatter={(value, name) => {
                  const skills =
                    name === "Strong Areas"
                      ? lastInterview?.strongAreas?.join(", ")
                      : lastInterview?.weakAreas?.join(", ");
                  return [`${value} skills`, skills];
                }}
              />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                wrapperStyle={{ fontSize: 12, color: "#64748b", paddingTop: 8 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { api } from '../apis/interceptors';
import { useNavigate } from 'react-router-dom';

const STACKS = ["MERN", "Java", "Python", "React", "Node"];
const LEVELS = ["Fresher", "Junior", "Mid", "Senior"];
const DURATIONS = [5, 10, 15, 30, 45, 60];

const STACK_ICONS = {
  MERN: "🧩",
  Java: "☕",
  Python: "🐍",
  React: "⚛️",
  Node: "🟢",
};

const LEVEL_STYLES = {
  Fresher: "from-emerald-400 to-emerald-500",
  Junior: "from-blue-400 to-[#2976DD]",
  Mid: "from-indigo-400 to-indigo-500",
  Senior: "from-purple-400 to-purple-500",
};

function SelectPill({ label, active, onClick, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200
      ${active
          ? "border-[#2976DD] bg-gradient-to-r from-[#2976DD] to-[#4A8BE8] text-white shadow-md shadow-blue-500/25 -translate-y-0.5"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
        }`}
    >
      {icon && <span aria-hidden>{icon}</span>}
      {label}
    </button>
  );
}

function InterviewCard({ card, onDelete }) {
  const navigate = useNavigate();

  function handleStart() {
    navigate('/new-interview', {
      state: {
        stack: card.stack,
        difficultyLevel: card.difficultyLevel,
        duration: card.duration,
        scheduledId: card._id,
      }
    });
  }

  async function handleDelete() {
    try {
      await api.delete(`/interview/scheduled/${card._id}`);
      onDelete(card._id); // tell parent to remove it from state
    } catch (err) {
      console.log(err);
    }
  }

  const levelGradient = LEVEL_STYLES[card.difficultyLevel] || "from-slate-400 to-slate-500";

  return (
    <div className="group relative flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
          {STACK_ICONS[card.stack] || "💻"}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-slate-800">{card.stack}</p>
            <span className={`rounded-full bg-gradient-to-r ${levelGradient} px-2.5 py-0.5 text-xs font-medium text-white`}>
              {card.difficultyLevel}
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {card.duration} min
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleStart}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2976DD] to-[#4A8BE8] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
        >
          Start
          <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
        </button>

        <button
          onClick={handleDelete}
          title="Delete"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition-colors duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
        >
          <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function ScheduleInterview() {
  const [stack, setStack] = useState(STACKS[0]);
  const [difficultyLevel, setDifficultyLevel] = useState(LEVELS[0]);
  const [duration, setDuration] = useState(15);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch existing scheduled interviews when page loads
  async function fetchCards() {
    try {
      const res = await api.get('/interview/scheduled');
      setCards(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCards();
  }, []);

  async function handleSchedule() {
    try {
      const res = await api.post('/interview/schedule', { stack, difficultyLevel, duration });
      // add the new card to the top of the list instantly, no need to refetch
      setCards(prev => [res.data.data, ...prev]);
    } catch (err) {
      console.log(err);
    }
  }

  function handleCardDelete(deletedId) {
    setCards(prev => prev.filter(c => c._id !== deletedId));
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Ambient background glows — matches Home.jsx */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-blue-50/80 blur-3xl" />
        <div className="absolute top-1/4 -right-32 h-[380px] w-[380px] rounded-full bg-indigo-50/70 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-16 lg:px-8">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-medium text-gray-600 shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2976DD]" />
            Set up your next mock interview
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Schedule an{" "}
            <span className="bg-gradient-to-br from-slate-800 via-[#2976DD] to-[#4A8BE8] bg-clip-text text-transparent">
              Interview
            </span>
          </h2>
          <p className="mt-3 text-slate-500">
            Pick your stack, difficulty and time — we'll take care of the rest.
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">

          {/* Stack */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-slate-700">Choose a stack</p>
            <div className="flex flex-wrap gap-2.5">
              {STACKS.map(s => (
                <SelectPill
                  key={s}
                  label={s}
                  icon={STACK_ICONS[s]}
                  active={stack === s}
                  onClick={() => setStack(s)}
                />
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-slate-700">Choose difficulty</p>
            <div className="flex flex-wrap gap-2.5">
              {LEVELS.map(l => (
                <SelectPill
                  key={l}
                  label={l}
                  active={difficultyLevel === l}
                  onClick={() => setDifficultyLevel(l)}
                />
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-slate-700">Choose duration</p>
            <div className="flex flex-wrap gap-2.5">
              {DURATIONS.map(d => (
                <SelectPill
                  key={d}
                  label={`${d} min`}
                  active={duration === d}
                  onClick={() => setDuration(d)}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleSchedule}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2976DD] to-[#4A8BE8] px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/35 sm:w-auto"
          >
            Schedule Interview
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Cards list */}
        <div className="mt-14">
          <h3 className="mb-5 text-lg font-bold text-slate-800">
            Your Scheduled Interviews
          </h3>

          {loading ? (
            <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-200 py-14">
              <p className="text-sm text-slate-400">Loading...</p>
            </div>
          ) : cards.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-14 text-center">
              <span className="mb-2 text-3xl">📋</span>
              <p className="text-sm text-slate-400">No interviews scheduled yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cards.map(card => (
                <InterviewCard key={card._id} card={card} onDelete={handleCardDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default ScheduleInterview;
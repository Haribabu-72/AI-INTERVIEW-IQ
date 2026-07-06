import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function InterviewCompleted() {
    const location = useLocation();
    const navigate = useNavigate();

    // Data passed from NewInterview.jsx via navigate('/interview/completed', { state: {...} })
    // Defensive fallback: if user refreshes this page directly, location.state will be undefined.
    const state = location?.state || {};
    const result = state.result || null;
    const reason = state.reason || 'unknown';

    const isTimeout = reason === 'timeout';

    function goToHistory() {
        navigate('/history');
    }

    function goToHome() {
        navigate('/');
    }

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
            <div className="bg-white rounded-3xl shadow-xl p-10 max-w-xl w-full text-center">

                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                        <span className="text-4xl">✓</span>
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-3xl font-bold text-gray-800 mb-3">
                    Interview Completed
                </h1>

                {/* Reason message */}
                <p className="text-gray-500 mb-8">
                    {isTimeout
                        ? "Time's up! Your interview has ended automatically."
                        : "You have successfully submitted your interview."}
                </p>

                {/* Result summary, only shown if we actually have result data */}
                {result ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-8 text-left">
                        <h2 className="font-semibold text-gray-700 mb-2">Result Summary</h2>
                        <pre className="text-sm text-gray-600 whitespace-pre-wrap break-words">
                            {JSON.stringify(result, null, 2)}
                        </pre>
                    </div>
                ) : (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8 text-sm text-yellow-700">
                        No result data was available. Your full results may still be
                        saved — check the History page.
                    </div>
                )}

                {/* Actions */}
                <div className="flex justify-center gap-4">
                    <button
                        onClick={goToHistory}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium"
                    >
                        View in History
                    </button>
                    <button
                        onClick={goToHome}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium"
                    >
                        Back to Home
                    </button>
                </div>

            </div>
        </div>
    );
}

export default InterviewCompleted;
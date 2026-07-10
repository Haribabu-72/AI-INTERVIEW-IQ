import React, { useEffect, useRef, useState, useContext } from 'react'
import { api } from '../apis/interceptors';
import socket from '../interviewSocket';
import { startListening, stopListening, stopSpeaking, textToSpeech } from '../utils/speech';
// import { data } from 'react-router-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import aiImage from '../assets/ai-dummy.jpeg'
import { INTERVIEW_STAGES } from '../constants';
import AiAvatar from '../components/AiAvatar';
import { UserProvider } from '../components/ContextProvider';

//for timer functionality

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function NewInterview() {

  const aiContentContainer = useRef();
  //timer functionality
  const navigate = useNavigate();
  const location = useLocation();
  // 1. Get the values passed from the card
  const { stack, difficultyLevel, duration, scheduledId } = location.state || {};

  // 2. Compute duration in seconds — now safe, duration exists
  const INTERVIEW_DURATION = duration ? duration * 60 : 0;

  // 3. Redirect guard — put it right here, before other useEffects
  useEffect(() => {
    if (!stack || !difficultyLevel || !duration) {
      navigate('/schedule-interview');
    }
  }, []);
  const timeUpRef = useRef(false); // tracks expiry immediately, no stale-state issues
  const interviewEndedRef = useRef(false); // ensures end-interview is only emitted once


  const { userDetails } = useContext(UserProvider);

  const [userText, setUserText] = useState("");
  const [answer, setAnswer] = useState("");
  const [question, setQuestion] = useState("First question");
  const [buttonText, setButtonText] = useState("Start Interview")
  const [currentState, setCurrentState] = useState(INTERVIEW_STAGES.DID_NOT_ANSWER_YET)
  const [buttonColor, setButtonColor] = useState("bg-blue-400")
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewResult, setInterviewResult] = useState(null);
  const [timer, setTimer] = useState(INTERVIEW_DURATION);
  const [isLastMinute, setIsLastMinute] = useState(false);

  //for questions part in rightside
  const [allQuestions, setAllQuestions] = useState([]);
  const [completedQuestions, setCompletedQuestions] = useState([]);



  async function callAI(e) {
    e.preventDefault();

    if (!userText.length) {
      return
    }


    try {
      const response = await api.post('/interview/liveInterview', { prompt: userText });

      console.log(response, response?.data?.data, 'ai response')

      aiContentContainer.current.innerText = response.data.data

    } catch (err) {
      console.log(err)

    }
  }


  function handleStartButton() {

    stopSpeaking(setIsAiSpeaking);

    if (!interviewStarted) {
      socket.emit("start-interview", {
        stack,
        difficultyLevel
      });
      setInterviewStarted(true)
      setButtonText("Start Answering");
      return
    }

    //onclick to start, enable mike and listen and chnage text to stop
    if (currentState === INTERVIEW_STAGES.DID_NOT_ANSWER_YET) {
      startListening(setAnswer);
      setButtonText("Stop Recording")
      setCurrentState(INTERVIEW_STAGES.ANSWERING)
      setButtonColor("bg-orange-400")
      return
    }

    //onclick to stop, disable mike and change text to submit
    if (currentState === INTERVIEW_STAGES.ANSWERING) {
      stopListening();
      setButtonText("Submit Answer")
      setCurrentState(INTERVIEW_STAGES.COMPLETED_ANSWER);
      setButtonColor("bg-green-400")
      return
    }

    //onclick to submit, answer should sent to backend(socket) and get a new question and chnage button text to start
    if (currentState === INTERVIEW_STAGES.COMPLETED_ANSWER) {

      //for questions on right side

      setCompletedQuestions(prev => [
        ...prev,
        question
      ]);

      socket.emit("submit-answer", {
        answer
      })
      setButtonText("Start Answering");
      setAnswer("");
      setCurrentState(INTERVIEW_STAGES.DID_NOT_ANSWER_YET);
      setButtonColor("bg-blue-400")
      return
    }

  }

  // function handleCompleteInterview() {
  //   stopListening();
  //   socket.emit("end-interview")
  // }

  function handleCompleteInterview() {
    if (interviewEndedRef.current) return; // already ended — do nothing
    interviewEndedRef.current = true;

    timeUpRef.current = true; // also stop any AI speech once user manually ends it
    stopSpeaking(setIsAiSpeaking);
    stopListening();
    socket.emit("end-interview");
    // mark the scheduled card as completed so it disappears from the list
    if (scheduledId) {
      api.patch(`/interview/scheduled/${scheduledId}`, { status: "completed" });
    }
    navigate('/interview/completed', { state: { result: interviewResult, reason: 'manual' } });
  }

  //timer functionality
  function handleTimeUp() {
    if (interviewEndedRef.current) return; // already ended — do nothing
    interviewEndedRef.current = true;

    timeUpRef.current = true;       // block any late-arriving AI question immediately
    stopSpeaking(setIsAiSpeaking);  // cut off AI mid-sentence if it's talking
    stopListening();                // stop the mic if user was answering
    socket.emit("end-interview");
    // mark the scheduled card as completed here too
    if (scheduledId) {
      api.patch(`/interview/scheduled/${scheduledId}`, { status: "completed" });
    }
    navigate('/interview/completed', { state: { result: interviewResult, reason: 'timeout' } });
  }


  useEffect(() => {
    socket.connect();

    //Listening for AI questions

    socket.on("ai-question", (data) => {

      //timer functionality
      if (timeUpRef.current) {
        // Time's already up — ignore this question entirely, don't speak it
        return;
      }

      const aiQuestion = data.question;
      setQuestion(aiQuestion);

      //for questions on rightside
      setAllQuestions(prev => {
        if (prev.includes(aiQuestion)) return prev;
        return [...prev, aiQuestion];
      });

      textToSpeech(aiQuestion, setIsAiSpeaking);
    })

    socket.on("interview-result", (data) => {

      console.log("Interview Saved");

      setInterviewResult(data);
    });

    return () => {
      socket.off("ai-question")
      socket.off("interview-result");
      socket.disconnect();
    }

  }, [])

  useEffect(() => {
    // Don't run the countdown until the interview has actually started
    if (!interviewStarted) return;

    const interval = setInterval(() => {
      setTimer((prev) => {

        if (prev <= 61) {
          setIsLastMinute(true);
        }

        if (prev <= 1) {
          clearInterval(interval);
          handleTimeUp();
          return 0;
        }

        return prev - 1;
      })
    }, 1000)

    return () => {
      clearInterval(interval);
    }
  }, [interviewStarted])

  // useEffect(() => {
  //   aiContentContainer.current.innerText = aiResponse;   
  // }, [])
  // Guard: don't render the interview UI until we know it's valid
  if (!stack || !difficultyLevel || !duration) {
    return null;
  }
  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-slate-100 to-slate-200 overflow-hidden">

      {/* TOP BAR — sticky, timer centered like an exam clock */}
      <div className="flex-shrink-0 bg-white border-b border-slate-200 shadow-sm px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center relative">

          <div
            className={`flex items-center gap-3 px-6 py-2.5 rounded-full border-2 transition-colors duration-300
            ${isLastMinute
                ? "bg-red-50 border-red-300 animate-pulse"
                : "bg-blue-50 border-blue-200"}`}
          >
            <svg
              className={`w-5 h-5 ${isLastMinute ? "text-red-500" : "text-blue-500"}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={`text-2xl font-mono font-bold tabular-nums
            ${isLastMinute ? "text-red-600" : "text-slate-700"}`}>
              {formatTime(timer)}
            </span>
          </div>

          {isLastMinute && (
            <span className="absolute right-0 text-sm font-medium text-red-500">
              Final minute!
            </span>
          )}

        </div>
      </div>

      {/* MAIN CONTENT — fills remaining height, no page scroll */}
      <div className="flex-1 min-h-0 max-w-7xl w-full mx-auto p-6 grid grid-cols-3 gap-6">

        {/* LEFT SIDE — fixed, never scrolls */}
        <div className="col-span-2 min-h-0">
          <div className="bg-white rounded-3xl shadow-xl p-8 h-full flex flex-col">

            <div className="flex justify-center">
              <AiAvatar speaking={isAiSpeaking} />
            </div>

            <div className="mt-6 text-center">
              <h2 className="text-2xl font-bold text-gray-800">
                {question}
              </h2>
            </div>

            <div className="mt-8 flex-1 min-h-0">
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full h-full border border-slate-300 rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                placeholder="Speak or type your answer..."
              />
            </div>

            <div className="mt-6 flex justify-center gap-4">

              <button
                onClick={handleStartButton}
                className={`${buttonColor} text-white px-5 py-2 cursor-pointer rounded-lg font-medium min-w-[140px] shadow-md hover:shadow-lg transition-shadow`}
              >
                {buttonText}
              </button>

              <button
                className={`px-5 py-2 rounded-lg font-medium min-w-[140px] text-white shadow-md transition-shadow
                ${(!interviewStarted || isLastMinute)
                    ? "bg-gray-400 cursor-not-allowed shadow-none"
                    : "bg-red-500 hover:bg-red-600 hover:shadow-lg"}`}
                onClick={handleCompleteInterview}
                disabled={!interviewStarted || isLastMinute}
              >
                Complete Interview
              </button>

            </div>

          </div>
        </div>

        {/* RIGHT SIDE — only this part scrolls, as questions grow */}
        <div className="min-h-0">
          <div className="bg-white rounded-3xl shadow-xl h-full flex flex-col overflow-hidden">

            <h3 className="font-bold text-xl px-5 pt-5 pb-3 flex-shrink-0 border-b border-slate-100">
              Interview Progress
            </h3>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {allQuestions.length === 0 ? (
                <p className="text-slate-400 text-sm text-center mt-6">
                  No questions yet
                </p>
              ) : (
                allQuestions.map((q, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border flex justify-between items-center gap-3
                    ${completedQuestions.includes(q)
                        ? "bg-green-50 border-green-300"
                        : q === question
                          ? "bg-yellow-50 border-yellow-300"
                          : "bg-gray-50 border-gray-200"
                      }`}
                  >
                    <span className="text-sm text-slate-700">
                      {q}
                    </span>

                    {completedQuestions.includes(q) ? (
                      <span className="text-green-600 font-bold flex-shrink-0">
                        ✓
                      </span>
                    ) : q === question ? (
                      <span className="text-yellow-600 font-semibold text-xs flex-shrink-0 whitespace-nowrap">
                        Current
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs flex-shrink-0 whitespace-nowrap">
                        Pending
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default NewInterview


/*

Weekend task
 1. A function that should accept text and convert into speech
 2. User will click a button  called start then start talking (giving answer)
 3. A function that should listen to speech and convert it into text
 4. User will click a button called stop to stop giving answer
 5. User can have one more button which says re-attempt to replace current answer
 6. User can have one more button whcih says No-Answer in red color 
 7. Once user gives answer then there should be a button saying submit answer
*/
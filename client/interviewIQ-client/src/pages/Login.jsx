import axios from 'axios';
import React, { useState } from 'react'
import { data, useNavigate } from 'react-router-dom';

function Login() {

  const [userCredentials, setUserCredentials] = useState({ email: "", password: "" })

  const navigate = useNavigate();

  function handleChange(e) {

    const { name, value } = e.target;

    const newUserCredentials = { ...userCredentials }
    newUserCredentials[name] = value

    console.log(newUserCredentials)

    setUserCredentials(newUserCredentials);
  }

  async function userLogin(e) {
    e.preventDefault();

    try {

      const loginData = await axios.post("http://localhost:4000/auth/login", userCredentials);
      console.log(loginData, "login data");

      navigate("/");

      localStorage.setItem('token', loginData.data.token)
      localStorage.setItem('user', JSON.stringify(loginData.data.userDetails))


    } catch (err) {
      console.log(err, err.response)
    }
  }


  return (
    // <>
    //   {/* 
    //   <div className='h-screen flex justify-center items-center'>
    //     <form onSubmit={userLogin}>
    //       <div>
    //         <label htmlFor="email">Email</label>
    //         <input type="email" name='email' id='email' onChange={handleChange} value={userCredentials.email}/>
    //       </div>
    //       <div>
    //         <label htmlFor="password">Password</label>
    //         <input type="password" name='password' id='password' onChange={handleChange} value={userCredentials.password}/>
    //       </div>
    //       <div>
    //         <input type="submit" />
    //       </div>
    //     </form>
    //   </div> */}

    //   <div className="min-h-screen bg-white flex justify-center items-center p-6">
    //     <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

    //       {/* Left */}
    //       <div className="p-8 lg:p-16 flex flex-col justify-center">

    //         <div className="mb-12">
    //           <h2 className="font-bold text-[#2976DD] text-xl">
    //             AI-InterviewIQ
    //           </h2>
    //         </div>

    //         <h1 className="text-5xl font-bold text-gray-900">
    //           Welcome Back
    //         </h1>

    //         <p className="text-gray-500 mt-3 mb-8">
    //           Continue your interview preparation journey
    //         </p>

    //         <form onSubmit={userLogin} className="space-y-5">

    //           <input
    //             type="email"
    //             name="email"
    //             placeholder="Email Address"
    //             value={userCredentials.email}
    //             onChange={handleChange}
    //             className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-[#2976DD] outline-none"
    //           />

    //           <input
    //             type="password"
    //             name="password"
    //             placeholder="Password"
    //             value={userCredentials.password}
    //             onChange={handleChange}
    //             className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-[#2976DD] outline-none"
    //           />

    //           <div className="flex justify-between text-sm text-gray-500">
    //             <label className="flex gap-2 items-center">
    //               <input type="checkbox" />
    //               Remember me
    //             </label>

    //             <button
    //               type="button"
    //               className="text-[#2976DD]"
    //             >
    //               Forgot Password?
    //             </button>
    //           </div>

    //           <button
    //             type="submit"
    //             className="w-full bg-[#2976DD] hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition"
    //           >
    //             Sign In
    //           </button>

    //           <p className="text-center text-gray-500">
    //             Don't have an account?{" "}
    //             <span
    //               onClick={() => navigate("/signup")}
    //               className="text-[#2976DD] cursor-pointer font-semibold"
    //             >
    //               Sign Up
    //             </span>
    //           </p>

    //         </form>
    //       </div>

    //       {/* Right */}
    //       <div className="hidden lg:block">
    //         <img
    //           src="/signup.jpg"
    //           alt="AI Interview IQ"
    //           className="w-full h-full object-cover"
    //         />
    //       </div>

    //     </div>
    //   </div>

    // </>
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');
 
        .aiiq-scope {
          --bg: #EEF3FB;
          --surface: #FFFFFF;
          --ink: #0F172A;
          --ink-muted: #64748B;
          --brand: #2976DD;
          --brand-dark: #1D5FBF;
          --accent: #17C3A2;
          --border: #E3E9F4;
          font-family: 'Inter', sans-serif;
        }
        .aiiq-display { font-family: 'Sora', sans-serif; }
        .aiiq-mono { font-family: 'JetBrains Mono', monospace; letter-spacing: 0.06em; }
 
        .aiiq-input {
          width: 100%;
          background: #F8FAFD;
          border: 1.5px solid var(--border);
          border-radius: 14px;
          padding: 14px 16px 14px 46px;
          font-size: 14.5px;
          color: var(--ink);
          transition: border-color .15s ease, box-shadow .15s ease, background .15s ease;
        }
        .aiiq-input::placeholder { color: #9AA5B8; }
        .aiiq-input:focus {
          outline: none;
          border-color: var(--brand);
          background: #fff;
          box-shadow: 0 0 0 4px rgba(41,118,221,0.12);
        }
        .aiiq-field { position: relative; }
        .aiiq-field svg {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #9AA5B8;
          pointer-events: none;
        }
        .aiiq-field:focus-within svg { color: var(--brand); }
 
        .aiiq-btn-primary {
          width: 100%;
          background: linear-gradient(135deg, var(--brand), var(--brand-dark));
          color: #fff;
          font-weight: 600;
          font-size: 15px;
          padding: 15px;
          border-radius: 14px;
          transition: transform .15s ease, box-shadow .15s ease, filter .15s ease;
          box-shadow: 0 10px 24px -8px rgba(41,118,221,0.55);
        }
        .aiiq-btn-primary:hover { filter: brightness(1.06); transform: translateY(-1px); }
        .aiiq-btn-primary:active { transform: translateY(0); }
 
        .aiiq-pulse-dot {
          width: 8px; height: 8px; border-radius: 999px; background: #FF5A5F;
          box-shadow: 0 0 0 0 rgba(255,90,95,0.6);
          animation: aiiq-pulse 1.8s infinite;
        }
        @keyframes aiiq-pulse {
          0% { box-shadow: 0 0 0 0 rgba(255,90,95,0.55); }
          70% { box-shadow: 0 0 0 8px rgba(255,90,95,0); }
          100% { box-shadow: 0 0 0 0 rgba(255,90,95,0); }
        }
 
        .aiiq-bars { display: flex; align-items: flex-end; gap: 3px; height: 18px; }
        .aiiq-bars span {
          width: 3px; background: var(--accent); border-radius: 2px;
          animation: aiiq-wave 1s ease-in-out infinite;
        }
        .aiiq-bars span:nth-child(1) { height: 40%; animation-delay: 0s; }
        .aiiq-bars span:nth-child(2) { height: 90%; animation-delay: .15s; }
        .aiiq-bars span:nth-child(3) { height: 60%; animation-delay: .3s; }
        .aiiq-bars span:nth-child(4) { height: 100%; animation-delay: .45s; }
        .aiiq-bars span:nth-child(5) { height: 50%; animation-delay: .6s; }
        @keyframes aiiq-wave {
          0%, 100% { transform: scaleY(0.6); }
          50% { transform: scaleY(1); }
        }
      `}</style>

      <div className="aiiq-scope min-h-screen flex justify-center items-center p-6" style={{ background: 'var(--bg)' }}>
        <div className="w-full max-w-6xl rounded-[28px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2" style={{ background: 'var(--surface)' }}>

          {/* Left */}
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">

            <div className="mb-10 flex items-center gap-2">
              <span
                className="aiiq-mono text-[11px] px-2.5 py-1 rounded-md text-white"
                style={{ background: 'var(--ink)' }}
              >
                AI · IQ
              </span>
              <span className="aiiq-display font-bold text-lg" style={{ color: 'var(--ink)' }}>
                InterviewIQ
              </span>
            </div>

            <h1 className="aiiq-display text-4xl sm:text-5xl font-bold" style={{ color: 'var(--ink)' }}>
              Welcome back
            </h1>

            <p className="mt-3 mb-9 text-[15px]" style={{ color: 'var(--ink-muted)' }}>
              Sign in to continue your interview preparation journey.
            </p>

            <form onSubmit={userLogin} className="space-y-4">

              <div className="aiiq-field">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={userCredentials.email}
                  onChange={handleChange}
                  className="aiiq-input"
                />
              </div>

              <div className="aiiq-field">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="5" y="11" width="14" height="9" rx="2.5" />
                  <path d="M8 11V7.5a4 4 0 0 1 8 0V11" strokeLinecap="round" />
                </svg>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={userCredentials.password}
                  onChange={handleChange}
                  className="aiiq-input"
                />
              </div>

              <div className="flex justify-between items-center text-sm pt-1" style={{ color: 'var(--ink-muted)' }}>
                <label className="flex gap-2 items-center cursor-pointer select-none">
                  <input type="checkbox" className="accent-[var(--brand)]" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="font-medium hover:underline"
                  style={{ color: 'var(--brand)' }}
                >
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="aiiq-btn-primary mt-2">
                Sign in
              </button>

              <p className="text-center text-sm pt-2" style={{ color: 'var(--ink-muted)' }}>
                Don't have an account?{" "}
                <span
                  onClick={() => navigate("/signup")}
                  className="cursor-pointer font-semibold hover:underline"
                  style={{ color: 'var(--brand)' }}
                >
                  Sign up
                </span>
              </p>

            </form>
          </div>

          {/* Right */}
          <div className="hidden lg:block relative">
            <img
              src="/signup.jpg"
              alt="AI Interview IQ"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(200deg, rgba(15,23,42,0.05) 10%, rgba(15,23,42,0.55) 100%)' }}
            />

            {/* Signature: live session chip */}
            <div className="absolute top-8 left-8 flex items-center gap-2.5 bg-white/95 backdrop-blur px-4 py-2.5 rounded-full shadow-lg">
              <span className="aiiq-pulse-dot" />
              <span className="aiiq-mono text-[11px] font-medium" style={{ color: 'var(--ink)' }}>
                LIVE SESSION
              </span>
            </div>

            {/* Signature: waveform / readiness card */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur px-5 py-4 rounded-2xl shadow-lg flex items-center justify-between">
              <div>
                <p className="aiiq-display font-semibold text-sm" style={{ color: 'var(--ink)' }}>
                  AI is listening
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  Real-time feedback as you speak
                </p>
              </div>
              <div className="aiiq-bars">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </>
  )
}

export default Login
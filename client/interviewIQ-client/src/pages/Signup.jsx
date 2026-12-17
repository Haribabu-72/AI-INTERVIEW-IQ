import React, { useState } from 'react'
import { BrowserRouter, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';

function Signup() {
    const [formValues, setFormValues] = useState({ name: "", email: "", dob: "", phone: "", password: "", confirmPassword: "" })

    const navigate = useNavigate();

    function updateFormData(e) {
        const { name, value } = e.target;

        console.log(name, value)

        //create a new object copy formValues
        const updatedFormValues = { ...formValues }

        updatedFormValues[name] = value;

        //checking for phone number
        if (name == "phone" && value.length > 10) {
            console.log("enter correct number")
            return
        }

        setFormValues(updatedFormValues);
    }

    async function signUp(e) {
        e.preventDefault();

        if (formValues.password !== formValues.confirmPassword) {
            // toast('Password Does not Match', {
            //     position: "top-right",
            //     autoClose: 5000,
            //     hideProgressBar: false,
            //     closeOnClick: false,
            //     pauseOnHover: true,
            //     draggable: true,
            //     progress: undefined,
            //     theme: "colored",
            //     // transition: Bounce,
            // });
            return
        }

        const body = {
            name: formValues.name,
            email: formValues.email,
            dob: formValues.dob,
            phone: formValues.phone,
            password: formValues.password
        }


        try {
            const dataFromSignUp = await axios.post("http://localhost:4000/auth/signup", body);
            console.log(dataFromSignUp, "data from signup");

            navigate("/login");

        } catch (err) {
            console.log(err.messdob)
        }

    }
    return (
        // <>
        //     {/* <div className='h-screen flex justify-center items-center'>
        //         <form className='flex flex-col gap-2' onSubmit={signUp}>
        //             <div>
        //                 <label htmlFor='name'>Name</label>
        //                 <input className='border-1' type='text' name='name' value={formValues.name} id='name' onChange={updateFormData} />
        //             </div>
        //             <div>
        //                 <label htmlFor='email'>Email</label>
        //                 <input className='border-1' type='email' name='email' value={formValues.email} id='email' onChange={updateFormData} />
        //             </div>
        //             <div>
        //                 <label htmlFor='dob'>Dob</label>
        //                 <input className='border-1' type='date' name='dob' id='dob' value={formValues.dob} onChange={updateFormData} />
        //             </div>
        //             <div>
        //                 <label htmlFor='phone'>Phone</label>
        //                 <input className='border-1' type='text' name='phone' value={formValues.phone} id='phone' onChange={updateFormData} />
        //             </div>
        //             <div>
        //                 <label htmlFor='password'>Password</label>
        //                 <input className='border-1' type='password' name='password' value={formValues.password} id='password' onChange={updateFormData} />
        //             </div>
        //             <div>
        //                 <label htmlFor='confirmPassword'>Confirm Password</label>
        //                 <input className='border-1' type='password' name='confirmPassword' value={formValues.confirmPassword} id='confirmPassword' onChange={updateFormData} />
        //             </div>
        //             <div>
        //                 <input type="Submit" />
        //             </div>
        //         </form>
        //     </div> */}
        //     <div className="h-screen bg-[#f5f7fb] flex items-center justify-center overflow-hidden">
        //         <div className="w-[95%] h-[92vh] max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-2">

        //             {/* Left Section */}
        //             <div className="px-10 lg:px-14 py-6 flex flex-col justify-center relative">

        //                 <div className="absolute top-6 left-6 border border-gray-300 rounded-full px-5 py-2">
        //                     <span className="font-semibold text-[#2976DD]">
        //                         AI-InterviewIQ
        //                     </span>
        //                 </div>

        //                 <div className="mt-6">
        //                     <h1 className="text-4xl font-bold text-gray-800">
        //                         Create an Account
        //                     </h1>

        //                     <p className="text-gray-500 mt-2">
        //                         Start your AI interview preparation journey
        //                     </p>
        //                 </div>

        //                 <form className="mt-6 flex flex-col gap-3" onSubmit={signUp}>

        //                     <input
        //                         className="bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#2976DD]"
        //                         type="text"
        //                         name="name"
        //                         placeholder="Full Name"
        //                         value={formValues.name}
        //                         onChange={updateFormData}
        //                     />

        //                     <input
        //                         className="bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#2976DD]"
        //                         type="email"
        //                         name="email"
        //                         placeholder="Email"
        //                         value={formValues.email}
        //                         onChange={updateFormData}
        //                     />

        //                     <input
        //                         className="bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#2976DD]"
        //                         type="date"
        //                         name="dob"
        //                         value={formValues.dob}
        //                         onChange={updateFormData}
        //                     />

        //                     <input
        //                         className="bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#2976DD]"
        //                         type="text"
        //                         name="phone"
        //                         placeholder="Phone Number"
        //                         value={formValues.phone}
        //                         onChange={updateFormData}
        //                     />

        //                     <input
        //                         className="bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#2976DD]"
        //                         type="password"
        //                         name="password"
        //                         placeholder="Password"
        //                         value={formValues.password}
        //                         onChange={updateFormData}
        //                     />

        //                     <input
        //                         className="bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#2976DD]"
        //                         type="password"
        //                         name="confirmPassword"
        //                         placeholder="Confirm Password"
        //                         value={formValues.confirmPassword}
        //                         onChange={updateFormData}
        //                     />

        //                     <button
        //                         type="submit"
        //                         className="bg-[#2976DD] hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition"
        //                     >
        //                         Create Account
        //                     </button>
        //                 </form>
        //             </div>

        //             {/* Right Section */}
        //             <div className="hidden lg:block relative">
        //                 <img
        //                     src="/signup.jpg"
        //                     alt="AI Interview"
        //                     className="w-full h-full object-cover"
        //                 />

        //                 <div className="absolute top-10 left-10 bg-[#2976DD] text-white px-6 py-4 rounded-2xl shadow-lg">
        //                     <h3 className="font-semibold">
        //                         AI Mock Interview
        //                     </h3>

        //                     <p className="text-sm opacity-90">
        //                         Practice • Analyze • Improve
        //                     </p>
        //                 </div>
        //             </div>

        //         </div>
        //     </div>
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
                border-radius: 12px;
                padding: 12px 14px 12px 44px;
                font-size: 14px;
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
                left: 15px;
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
                padding: 14px;
                border-radius: 12px;
                transition: transform .15s ease, box-shadow .15s ease, filter .15s ease;
                box-shadow: 0 10px 24px -8px rgba(41,118,221,0.55);
              }
              .aiiq-btn-primary:hover { filter: brightness(1.06); transform: translateY(-1px); }
              .aiiq-btn-primary:active { transform: translateY(0); }
 
              .aiiq-bars { display: flex; align-items: flex-end; gap: 3px; height: 16px; }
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
 
              .aiiq-scroll::-webkit-scrollbar { width: 6px; }
              .aiiq-scroll::-webkit-scrollbar-thumb { background: var(--border); border-radius: 999px; }
            `}</style>
 
            <div className="aiiq-scope h-screen flex items-center justify-center overflow-hidden" style={{ background: 'var(--bg)' }}>
                <div className="w-[95%] h-[92vh] max-w-6xl rounded-[28px] shadow-2xl overflow-hidden grid lg:grid-cols-2" style={{ background: 'var(--surface)' }}>
 
                    {/* Left Section */}
                    <div className="aiiq-scroll px-8 sm:px-12 lg:px-14 py-8 flex flex-col justify-center overflow-y-auto">
 
                        <div className="mb-6 flex items-center gap-2">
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
 
                        <div>
                            <h1 className="aiiq-display text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
                                Create your account
                            </h1>
 
                            <p className="mt-2 text-[15px]" style={{ color: 'var(--ink-muted)' }}>
                                Start your AI interview preparation journey.
                            </p>
                        </div>
 
                        <form className="mt-7 flex flex-col gap-3.5" onSubmit={signUp}>
 
                            <div className="aiiq-field">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <circle cx="12" cy="8" r="3.5" />
                                    <path d="M4.5 20c1.4-4 5-5.5 7.5-5.5s6.1 1.5 7.5 5.5" strokeLinecap="round" />
                                </svg>
                                <input
                                    className="aiiq-input"
                                    type="text"
                                    name="name"
                                    placeholder="Full name"
                                    value={formValues.name}
                                    onChange={updateFormData}
                                />
                            </div>
 
                            <div className="aiiq-field">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="3" y="5" width="18" height="14" rx="3" />
                                    <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <input
                                    className="aiiq-input"
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formValues.email}
                                    onChange={updateFormData}
                                />
                            </div>
 
                            <div className="aiiq-field">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
                                    <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" strokeLinecap="round" />
                                </svg>
                                <input
                                    className="aiiq-input"
                                    type="date"
                                    name="dob"
                                    value={formValues.dob}
                                    onChange={updateFormData}
                                />
                            </div>
 
                            <div className="aiiq-field">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                                    <path d="M11 18h2" strokeLinecap="round" />
                                </svg>
                                <input
                                    className="aiiq-input"
                                    type="text"
                                    name="phone"
                                    placeholder="Phone number"
                                    value={formValues.phone}
                                    onChange={updateFormData}
                                />
                            </div>
 
                            <div className="aiiq-field">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="5" y="11" width="14" height="9" rx="2.5" />
                                    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" strokeLinecap="round" />
                                </svg>
                                <input
                                    className="aiiq-input"
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={formValues.password}
                                    onChange={updateFormData}
                                />
                            </div>
 
                            <div className="aiiq-field">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="5" y="11" width="14" height="9" rx="2.5" />
                                    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" strokeLinecap="round" />
                                    <path d="M12 15v2" strokeLinecap="round" />
                                </svg>
                                <input
                                    className="aiiq-input"
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    value={formValues.confirmPassword}
                                    onChange={updateFormData}
                                />
                            </div>
 
                            <button type="submit" className="aiiq-btn-primary mt-2">
                                Create account
                            </button>
 
                            <p className="text-center text-sm pt-1" style={{ color: 'var(--ink-muted)' }}>
                                Already have an account?{" "}
                                <span
                                    onClick={() => navigate("/login")}
                                    className="cursor-pointer font-semibold hover:underline"
                                    style={{ color: 'var(--brand)' }}
                                >
                                    Sign in
                                </span>
                            </p>
                        </form>
                    </div>
 
                    {/* Right Section */}
                    <div className="hidden lg:block relative">
                        <img
                            src="/signup.jpg"
                            alt="AI Interview"
                            className="w-full h-full object-cover"
                        />
                        <div
                            className="absolute inset-0"
                            style={{ background: 'linear-gradient(200deg, rgba(15,23,42,0.05) 10%, rgba(15,23,42,0.55) 100%)' }}
                        />
 
                        <div className="absolute top-8 left-8 bg-white/95 backdrop-blur px-5 py-4 rounded-2xl shadow-lg max-w-[240px]">
                            <h3 className="aiiq-display font-semibold text-sm" style={{ color: 'var(--ink)' }}>
                                AI Mock Interview
                            </h3>
                            <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                                Practice &bull; Analyze &bull; Improve
                            </p>
                        </div>
 
                        <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur px-5 py-4 rounded-2xl shadow-lg flex items-center justify-between">
                            <div>
                                <p className="aiiq-display font-semibold text-sm" style={{ color: 'var(--ink)' }}>
                                    Built for real feedback
                                </p>
                                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                                    Every session scored, every answer improved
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

export default Signup
<div align="center">

# 🤖 AI-InterviewIQ

### Your Personal AI Interview Coach — Practice Smarter. Speak Confidently. Get Hired.

**An AI-powered mock interview platform that helps students and job seekers prepare for technical interviews through interactive, voice-enabled practice and personalized performance feedback.**

<br/>

![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/API-Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Real--Time-Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

<br/>

**🚀 Nail Every Interview. Land Every Offer.**

</div>

---

## ✨ About the Project

Preparing for technical interviews can be challenging. Candidates often struggle to find a realistic practice environment, receive useful feedback, and understand which skills need improvement.

**AI-InterviewIQ** is designed to make interview preparation more interactive, accessible, and structured. Users can configure a mock interview based on their technology stack, experience level, and preferred duration. An AI interviewer asks questions in real time, candidates respond using their microphone, and the platform evaluates the interview and stores the results for later review.

Instead of simply practising questions, users can review their performance, identify strengths and weak areas, and use feedback to guide their next preparation session.

## 🎯 Project Objectives

- Provide an interactive AI-driven mock interview experience.
- Support practice across multiple technology stacks and experience levels.
- Make the interview experience more natural with speech input and spoken AI questions.
- Generate feedback on technical knowledge and communication.
- Track interview performance and review previous attempts.
- Help candidates identify areas that need more practice.

## 🌟 Key Features

<table>
<tr>
<td width="50%">

### 🔐 User Authentication
- User registration and login.
- JWT-based authentication.
- Protected API requests using authentication middleware.

</td>
<td width="50%">

### 🎛️ Custom Interview Setup
- Select a technology stack.
- Choose an experience level.
- Set an interview duration.
- Schedule and manage upcoming interviews.

</td>
</tr>
<tr>
<td width="50%">

### 🎙️ Live AI Interview
- AI-generated interview questions.
- Real-time question and answer exchange.
- Microphone-based answer capture.
- Spoken AI questions.
- Interview countdown timer.

</td>
<td width="50%">

### 🧠 AI-Powered Evaluation
- Technical performance score.
- Communication score.
- Strong and weak areas.
- Personalized feedback based on the conversation.

</td>
</tr>
<tr>
<td width="50%">

### 📊 Performance Dashboard
- Technical score visualisation.
- Skills/performance visualisation.
- Interview history table.
- Overview of previous interview performance.

</td>
<td width="50%">

### 🗂️ Interview History
- View completed interviews.
- Review saved interview information.
- Track previous attempts.
- Manage scheduled interviews.

</td>
</tr>
</table>

## 🔄 How It Works

```mermaid
flowchart TD
    A([Get Started]) --> B[Sign Up / Login]
    B --> C[Choose Stack, Level & Duration]
    C --> D[Start Mock Interview]
    D --> E[AI Generates Interview Question]
    E --> F[Question Is Spoken to Candidate]
    F --> G[Candidate Answers Using Microphone]
    G --> H[Answer Sent Through Socket.IO]
    H --> I[AI Generates Next Question]
    I --> G
    G --> J[End Interview / Timer Expires]
    J --> K[AI Evaluates Interview Conversation]
    K --> L[Save Scores & Feedback in MongoDB]
    L --> M[Dashboard & Interview History]
```

## 🧰 Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| **React.js** | Component-based user interface |
| **JavaScript (ES6+)** | Application logic and interactions |
| **Tailwind CSS** | Responsive styling and UI design |
| **React Router** | Client-side navigation |
| **Axios** | HTTP communication with backend APIs |
| **Socket.IO Client** | Real-time interview communication |
| **React Toastify** | Toast notification support |
| **Speech utilities** | Microphone input and text-to-speech interactions |

### Backend

| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime |
| **Express.js** | Backend server and REST API routes |
| **MongoDB** | Persistent application and interview data |
| **Mongoose** | MongoDB object modelling |
| **Socket.IO** | Real-time, bidirectional interview events |
| **JSON Web Token (JWT)** | Authentication and socket identity verification |
| **dotenv** | Environment variable configuration |
| **CORS** | Cross-origin request configuration |

### AI & Interview Intelligence

The backend separates AI question generation and interview evaluation into dedicated functions:

- `askAI()` — generates the next interview question using the conversation context.
- `getFeedbackFromAI()` — evaluates the completed conversation and returns structured feedback.
- `startInterviewSystemPrompt()` — prepares the interview context using the selected stack and difficulty.
- `endInterviewSystemPrompt()` — defines the final interview evaluation instructions.

> **AI provider note:** The supplied files show the AI integration functions and prompt flow, but do not identify the underlying AI provider or model. Add the exact provider/model here once confirmed from the implementation in `controllers/auth/live-interview.js` or your environment configuration.

## 🏗️ Application Architecture

```text
                    ┌─────────────────────────────┐
                    │       React Frontend        │
                    │                             │
                    │ Home • Login • Signup       │
                    │ Schedule • Live Interview   │
                    │ Dashboard • History         │
                    └──────────────┬──────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
              REST API (Axios)             Socket.IO Client
                    │                             │
                    ▼                             ▼
          ┌───────────────────┐       ┌────────────────────┐
          │  Express Server   │       │  Socket.IO Server  │
          │                   │       │                    │
          │ Auth & Interview  │       │ Live Q&A Events    │
          │ API Routes        │       │ Session Handling   │
          └─────────┬─────────┘       └──────────┬─────────┘
                    │                            │
                    │                   ┌────────▼─────────┐
                    │                   │   AI Functions   │
                    │                   │                  │
                    │                   │ askAI()          │
                    │                   │ getFeedback...() │
                    │                   └──────────────────┘
                    │
                    ▼
          ┌───────────────────┐
          │     MongoDB       │
          │                   │
          │ User & Interview  │
          │ Records           │
          └───────────────────┘
```

### Real-Time Interview Event Flow

| Event | Direction | Purpose |
|---|---|---|
| `start-interview` | Client → Server | Starts an interview session with the selected stack and level |
| `ai-question` | Server → Client | Sends the generated question to the frontend |
| `submit-answer` | Client → Server | Sends the candidate's answer |
| `get-conversation` | Client → Server | Requests the current interview conversation |
| `conversation-data` | Server → Client | Returns the conversation data |
| `end-interview` | Client → Server | Ends the session and starts evaluation |
| `interview-result` | Server → Client | Returns the saved interview result |

## 🖥️ Main Application Modules

| Module | Description |
|---|---|
| **Home** | Introduces the platform and provides navigation to interview practice and dashboard |
| **Signup / Login** | Handles account creation and user login |
| **Schedule Interview** | Configures and manages interviews by stack, difficulty, and duration |
| **New Interview** | Runs the live question-and-answer session with speech interaction and timer |
| **Interview Completed** | Displays the completion state and available result information |
| **Interview History** | Displays previously saved interviews |
| **Dashboard** | Visualises technical scores, skills, and interview records |
| **Authentication Middleware** | Verifies JWTs for protected backend requests |
| **Interview Socket Handler** | Manages live interview sessions, AI questions, answers, and evaluation |

## 🧪 Supported Interview Configurations

### Technology Stacks

- 🧩 MERN
- ☕ Java
- 🐍 Python
- ⚛️ React
- 🟢 Node.js

### Experience Levels

- 🌱 Fresher
- 💻 Junior
- 🚀 Mid
- 🏆 Senior

### Interview Durations

5, 10, 15, 30, 45, or 60 minutes.

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) and npm
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)
- Git
- A modern browser with microphone access for speech-based practice

### 2. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repository>.git
cd <your-repository>
```

### 3. Install Frontend Dependencies

Open a terminal in your frontend project directory:

```bash
npm install
```

Start the frontend using the script configured in its `package.json`:

```bash
npm run dev
```

If your frontend uses Create React App, the start command may instead be:

```bash
npm start
```

### 4. Install Backend Dependencies

Open another terminal in your backend directory:

```bash
npm install
```

### 5. Configure Environment Variables

Create a `.env` file in the backend directory.

```env
PORT=4000
DB_URI=your_mongodb_connection_string
TOKEN_SECRET_KEY=your_secure_jwt_secret

# Add the AI provider's API key and model settings
# using the exact variable names expected by your AI controller.
```

**Important:** Keep `.env` out of version control. Never commit database credentials, JWT secrets, or AI API keys.

### 6. Start the Backend

```bash
npm start
```

Or, if your backend package uses a development script:

```bash
npm run dev
```

The server uses the configured `PORT` and connects to MongoDB through `DB_URI`.

### 7. Open the Application

Open the local frontend URL printed by your development server. Make sure the frontend API configuration points to the backend running at `http://localhost:4000` (or your configured backend URL).

> **Configuration reminder:** The supplied frontend files contain requests to `http://localhost:4000`. If you deploy the application or change the backend port, update the API base URL/interceptor and Socket.IO client URL accordingly.

## 🔒 Security & Data Handling

- JWT is used to identify authenticated users.
- The backend verifies JWTs for protected HTTP requests.
- Socket connections also verify the supplied token before associating a socket with a user.
- MongoDB stores interview records, including scores, feedback, and conversation data.
- Store secrets in environment variables and do not expose them in frontend code.

## 📈 What Makes AI-InterviewIQ Useful?

**Practice → Evaluate → Improve → Repeat**

AI-InterviewIQ brings interview practice and performance review into one workflow. Candidates can practise questions relevant to their selected technology and level, receive feedback based on their interview conversation, and revisit their progress through the dashboard and interview history.

The goal is simple: help candidates turn every practice interview into a learning opportunity.

## 🚧 Future Enhancements

Potential improvements for future versions:

- [ ] Add downloadable interview performance reports.
- [ ] Add more technology stacks and role-specific interview tracks.
- [ ] Provide topic-wise progress tracking across multiple interviews.
- [ ] Add a personalised preparation roadmap with weekly goals.
- [ ] Improve accessibility and support for different speech environments.
- [ ] Add automated tests and deployment configuration.
- [ ] Add stronger session recovery and error handling for interrupted interviews.

## 🤝 Contributing

Contributions, ideas, and suggestions are welcome!

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push the branch: `git push origin feature/your-feature`.
5. Open a Pull Request.

## 👨‍💻 Project

**AI-InterviewIQ — An AI-Powered Mock Interview and Performance Analysis Platform**

Built to help students and job seekers practise with confidence and prepare for their next opportunity.

---

<div align="center">

### ⭐ If you find this project useful, consider giving it a star!

**Practice with purpose. Improve with feedback. Interview with confidence.**

</div>

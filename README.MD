# 🚀 ChatBot Application (Full Stack)

A full-stack **ChatBot web application** built with:

* ⚡ **Frontend**: React (Vite)
* ⚙️ **Backend**: FastAPI (Python)
* 🔗 **LLM Integration**: External API (via streaming responses)

---

## 📌 Features

* 💬 Real-time chat with streaming responses
* 🧠 LLM-powered backend
* 🗂️ Multiple chat sessions (stored in localStorage)
* 📜 Chat history sidebar
* ⚡ Fast and responsive UI
* 🔁 Full-stack dev setup with one command

---

## 📁 Project Structure

```
ChatBot/
│
├── backend/               # FastAPI backend
│   ├── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/              # React (Vite) frontend
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── .env
│
├── package.json           # Root scripts (runs both frontend + backend)
└── package-lock.json
```

---

## ⚙️ Prerequisites

Make sure you have installed:

* Node.js (>= 18)
* npm
* Python (>= 3.9)
* pip

---

## 🔐 Environment Variables

### 📌 Backend (`backend/.env`)

```
LLM_URL=<your_llm_api_endpoint>
MODEL=<model_name>
```

Example:

```
LLM_URL=http://localhost:11434/api/generate
MODEL=llama3
```

---

### 📌 Frontend (`frontend/.env`)

```
VITE_API_URL=http://localhost:8000
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/chatbot-app.git
cd chatbot-app/ChatBot
```

---

### 2️⃣ Install Root & Frontend Dependencies

```bash
npm run setup
```

This will:

* Install root dependencies
* Install frontend dependencies

---

### 3️⃣ Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

This will:

* Install backend dependencies

---

### 4️⃣ Run the Application

```bash
npm start
```

This runs:

* Backend → http://localhost:8000
* Frontend → http://localhost:5173

---

## 🧪 Manual Run (Optional)

### ▶ Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

---

### ▶ Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔄 API Endpoint

### GET `/getResponse`

Streams response from LLM.

**Query Params:**

```
prompt=<your_input>
```

Example:

```
http://localhost:8000/getResponse?prompt=Hello
```

---

## 🧠 How It Works

1. User types a message in frontend
2. Frontend sends request to FastAPI backend
3. Backend forwards prompt to LLM API
4. LLM response is streamed back token-by-token
5. UI updates in real-time

---

## 💡 Key Technologies

* React + Vite
* FastAPI
* Streaming APIs (chunked responses)
* LocalStorage (chat persistence)
* Fetch API (ReadableStream)

---

## 🛠️ Development Notes

* Chat sessions are saved in **localStorage**
* Each chat has a unique timestamp ID
* Streaming handled via `ReadableStream` on frontend
* Backend uses `StreamingResponse`

---

## 🐛 Troubleshooting

### ❌ Backend not starting

* Check `.env` file exists
* Ensure `LLM_URL` and `MODEL` are set

### ❌ Frontend can't connect

* Verify `VITE_API_URL`
* Ensure backend is running

### ❌ Empty responses

* Check LLM server is running
* Confirm API format matches expected response

---

## 📦 Future Improvements

* Authentication system
* Database (MongoDB / PostgreSQL)
* Chat export (PDF/Markdown)
* Message search
* UI improvements (themes, avatars)

---

## 🤝 Contributing

1. Fork the repo
2. Create a new branch
3. Make changes
4. Submit a PR

---

## 👨‍💻 Author

Chandra Sekhar Chinthala

---

🔥 Happy Coding!

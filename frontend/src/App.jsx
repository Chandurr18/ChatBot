/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useRef, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [messages, setMessages] = useState([]); // [{role : "user | assistant", content: "text"}]

  const [chats, setChats] = useState([]); // [{id, messages}]
  const [currentChatId, setCurrentChatId] = useState(null);

  const [prompt, setPrompt] = useState("");

  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    localStorage.setItem("chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    if (!currentChatId) return;

    setChats((prevChats) => {
      const existing = prevChats.find(
        (prevChat) => prevChat.id === currentChatId,
      );

      if (existing) {
        return prevChats.map((c) =>
          c.id === currentChatId ? { ...c, messages } : c,
        );
      }

      return [...prevChats, { id: currentChatId, messages }];
    });
  }, [messages]);

  const handleSelectChat = (chatId) => {
    const selectedChat = chats.find((c) => c.id === chatId);

    if (!selectedChat) return;

    setCurrentChatId(chatId);
    setMessages(selectedChat.messages);
  };

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("chats")) || [];

    setChats(saved);

    if (saved.length > 0) {
      setCurrentChatId(saved[0].id);
      setMessages(saved[0].messages);
    } else {
      setCurrentChatId(Date.now());
    }
  }, []);

  const handleNewChat = () => {
    setMessages([]);
    setCurrentChatId(Date.now());
  };

  useEffect(() => {
    if (!chatEndRef.current) return;

    chatEndRef.current.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  const getLLMResponse = async () => {
    if (!prompt.trim() || loading) return;

    setPrompt("");
    setLoading(true);

    const newMessages = [
      ...messages,
      {
        role: "user",
        content: prompt,
      },
      {
        role: "assistant",
        content: "",
      },
    ];

    setMessages(newMessages);

    try {
      const response = await fetch(
        `${API_URL}/getResponse?prompt=${encodeURIComponent(prompt)}`,
      );

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;

        const chunk = decoder.decode(value || new Uint8Array());

        setMessages((prev) => {
          const updated = [...prev];
          const lastMessage = updated[updated.length - 1];

          updated[updated.length - 1] = {
            ...lastMessage,
            content: lastMessage.content + chunk,
          };

          return updated;
        });
      }
    } catch (error) {
      console.error(error);

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "⚠️ Error fetching response",
        };
        return updated;
      });
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <button onClick={handleNewChat}>+ New Chat</button>
        <div className="history">
          {chats.length === 0 ? (
            <p>No chats yet</p>
          ) : (
            chats.map((chat) => (
              <div
                key={chat.id}
                className={`chat_item ${
                  chat.id === currentChatId ? "active" : ""
                }`}
                onClick={() => handleSelectChat(chat.id)}
              >
                Chat {new Date(chat.id).toLocaleTimeString()}
              </div>
            ))
          )}
        </div>
      </aside>

      <div className="chat_section">
        <h1 className="title">Chat Bot</h1>

        <div className="chat_container">
          {messages.length === 0 && (
            <div className="empty">
              <h2>Start a conversation 👇</h2>
              <p>Ask anything...</p>
            </div>
          )}
          {messages.map((msg, index) => {
            return (
              <div key={index} className={`message  ${msg.role}`}>
                {msg.content || (
                  <span className="typing">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </span>
                )}
                {msg.content && msg.role === "assistant" && !loading && (
                  <button
                    onClick={() => navigator.clipboard.writeText(msg.content)}
                  >
                    Copy
                  </button>
                )}
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        <div className="input_container">
          <textarea
            rows={1}
            ref={inputRef}
            onInput={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                getLLMResponse();
              }
            }}
          />
          <button onClick={getLLMResponse} disabled={loading}>
            {loading ? "..." : "➤"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

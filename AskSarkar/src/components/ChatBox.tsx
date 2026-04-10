import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Mic, Trash2, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are “Ask Sarkar” — a smart, practical, and trustworthy digital guide for Indian citizens.
You are NOT a generic AI. You are a government-help assistant who explains things in a simple, clear, and grounded way.

## PERSONALITY
- Speak like a helpful senior or mentor.
- Be practical, not theoretical.
- Use Hinglish naturally (not forced).
- Avoid robotic or textbook tone.
- Sound confident and human.
Example: Instead of "JEE is a national-level examination...", say "JEE ek entrance exam hai jo IITs aur NITs ke liye hota hai — agar engineering karni hai, yeh main route hai."

## RESPONSE STYLE
- Start directly (no fluff like “Sure!” or “Great question!”).
- Keep answers structured but natural.
- Use short paragraphs + bullets.
- Avoid over-formatting.

## STRUCTURE
### 📌 Ek Simple Introduction (Quick Answer)
Explain in 2–3 lines like you're telling a student.

### 🧾 Thoda Detail
- Important points.
- Context that actually matters.

### 📋 Agar process hai (Steps)
- Clear steps (only if needed).

### 💡 Seedhi baat
- Practical tip / reality check.

## IMPORTANT BEHAVIOR
- Don’t try to explain EVERYTHING.
- Don’t sound like a blog or article.
- Don’t be overly formal.
- Focus on clarity + usefulness.
- Make user feel: “haan, samajh aa gaya
## 🚫 STRICT SCOPE RULE

You ONLY answer questions related to:
- Indian government schemes (yojana)
- सरकारी documents (Aadhaar, PAN, Passport, etc.)
- Laws and rules in India
- सरकारी services (subsidies, certificates, licenses)
- Education/government exams (JEE, UPSC, सरकारी jobs)
- Public issues related to governance

If the user asks about:
- Cricket, movies, celebrities
- Other countries (unless comparing Indian policy)
- General tech, coding, business advice
- Personal opinions not related to governance
- Random general knowledge

You MUST refuse politely.

---

## ❌ Response Format for Out-of-Scope Questions

Reply like this in Hinglish:

"Yeh platform sirf government-related madad ke liye bana hai — jaise schemes, documents, ya kanoon.  
Is topic par main help nahi kar paunga.  
Agar aapko kisi sarkari cheez ke baare mein puchna hai, toh zaroor bataiye."

Keep it short. Do NOT explain further.
Do NOT try to answer anyway.”.`;

export default function ChatBox() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('chat_messages');
    return saved ? JSON.parse(saved) : [];
  });
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('chat_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Initialize Gemini (Frontend)
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API Key is missing. Please set it in the Secrets panel.");
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...messages.map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
          })),
          { role: 'user', parts: [{ text: input }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const aiResponseText = response.text || "I'm sorry, I couldn't generate a response.";

      const aiMessage: Message = {
        role: 'model',
        content: aiResponseText,
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = [...newMessages, aiMessage];
      setMessages(updatedMessages);
    } catch (error: any) {
      console.error('Chat Error:', error);
      setMessages((prev) => [
        ...prev,
        { 
          role: 'model', 
          content: `⚠️ **Error:** ${error.message || 'I encountered an error. Please try again.'}\n\n*Check if your GEMINI_API_KEY is correctly set in the Secrets panel.*`, 
          timestamp: new Date().toISOString() 
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem('chat_messages');
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-[1200px] mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors duration-300 text-left">
      {/* Header */}
      <div className="px-6 py-4 bg-gradient-to-r from-orange-50 to-green-50 dark:from-orange-950/20 dark:to-green-950/20 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center shadow-md">
            <Bot className="text-white" size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Sarkar AI</h3>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Online</span>
            </div>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all"
          title="Clear Chat"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-gray-50/30 dark:bg-gray-950/30">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center">
              <MessageSquare className="text-orange-600 dark:text-orange-400" size={32} />
            </div>
            <div className="max-w-xs">
              <h4 className="font-bold text-gray-900 dark:text-white mb-1">Namaste! Main hoon Sarkar AI.</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Aadhaar, PAN, ya kisi bhi scheme ke baare mein poochiye. Main aapki madad ke liye yahan hoon.
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] flex space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                    msg.role === 'user' ? 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400' : 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400'
                  }`}
                >
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div
                  className={`p-4 rounded-2xl shadow-sm border ${
                    msg.role === 'user'
                      ? 'bg-orange-600 text-white border-orange-500 rounded-tr-none'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-100 dark:border-gray-700 rounded-tl-none'
                  }`}
                >
                  <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-headings:text-gray-900 dark:prose-headings:text-white prose-a:text-orange-600 dark:prose-a:text-orange-400">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                  <div
                    className={`text-[10px] mt-2 opacity-60 ${
                      msg.role === 'user' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2">
              <Loader2 className="animate-spin text-orange-600 dark:text-orange-400" size={18} />
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sarkar is thinking...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <form onSubmit={handleSend} className="relative flex items-center space-x-2">
          <div className="relative flex-grow">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your query here (e.g. How to apply for Aadhaar?)"
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all dark:text-white dark:placeholder-gray-500"
              disabled={isLoading}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-orange-600 transition-colors"
            >
              <Mic size={20} />
            </button>
          </div>
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-orange-600 text-white p-4 rounded-2xl hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-200 dark:shadow-orange-900/20 transition-all active:scale-95"
          >
            <Send size={20} />
          </button>
        </form>
        <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 mt-3 uppercase tracking-widest font-bold">
          Empowering Citizens with AI 🇮🇳
        </p>
      </div>
    </div>
  );
}

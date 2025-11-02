import React, { useState, useRef, useEffect } from 'react';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';
import { XMarkIcon } from './icons/XMarkIcon';
import { sendMessageToBot } from '../services/chatbotService';

interface Message {
    text: string;
    sender: 'user' | 'bot';
}

const ChatbotWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { text: 'Olá! 👋 Como posso te ajudar a encontrar o curso ideal hoje?', sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = { text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const botResponse = await sendMessageToBot(inputValue);
            const botMessage: Message = { text: botResponse, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            const errorMessage: Message = { text: 'Desculpe, ocorreu um erro.', sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const toggleChat = () => setIsOpen(!isOpen);

    return (
        <>
            <button
                onClick={toggleChat}
                className="fixed bottom-6 right-6 bg-pink-500 text-white p-4 rounded-full shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-transform duration-300 hover:scale-110 z-20"
                aria-label="Abrir chat"
            >
                <ChatBubbleIcon className="w-8 h-8" />
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 w-80 h-[28rem] bg-white rounded-2xl shadow-2xl flex flex-col z-20 border border-gray-200 animate-fade-in-up">
                    <header className="bg-pink-500 text-white p-4 flex justify-between items-center rounded-t-2xl">
                        <h3 className="font-bold">Assistente Virtual</h3>
                        <button onClick={toggleChat} aria-label="Fechar chat">
                            <XMarkIcon className="w-6 h-6" />
                        </button>
                    </header>
                    
                    <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-pink-50/50">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-pink-400 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-gray-200 text-gray-800 rounded-2xl rounded-bl-none p-3">
                                    <div className="flex items-center gap-2">
                                        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 flex items-center gap-2 bg-white rounded-b-2xl">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Digite sua dúvida..."
                            className="flex-1 px-4 py-2 bg-gray-100 border border-gray-200 rounded-full focus:ring-2 focus:ring-pink-400 focus:border-pink-400 focus:outline-none transition-colors duration-300"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 disabled:bg-pink-300 disabled:cursor-not-allowed transition-colors"
                            disabled={isLoading || !inputValue.trim()}
                            aria-label="Enviar mensagem"
                        >
                            <PaperAirplaneIcon className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};

export default ChatbotWidget;

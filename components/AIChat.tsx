'use client';

import { useState } from 'react';
import { Send, Sparkles, Copy, Check } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  code?: string;
}

interface AIChatProps {
  currentCode: string;
  onCodeUpdate: (code: string) => void;
}

export default function AIChat({ currentCode, onCodeUpdate }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI coding assistant. I can help you write, refactor, and debug code. Try asking me to:\n\n• Add a new feature\n• Refactor existing code\n• Fix bugs\n• Explain code\n• Generate tests',
    },
  ]);
  const [input, setInput] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const assistantMessage: Message = generateResponse(input, currentCode);
      setMessages((prev) => [...prev, assistantMessage]);
      
      if (assistantMessage.code) {
        onCodeUpdate(assistantMessage.code);
      }
    }, 500);

    setInput('');
  };

  const generateResponse = (query: string, code: string): Message => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('add') && lowerQuery.includes('button')) {
      return {
        role: 'assistant',
        content: 'I\'ve added a button component to your code. The button includes hover effects and proper TypeScript types.',
        code: code + `\n\nfunction NewButton() {
  return (
    <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
      Click Me
    </button>
  );
}`,
      };
    }

    if (lowerQuery.includes('refactor')) {
      return {
        role: 'assistant',
        content: 'I\'ve refactored your code to improve readability and maintainability. The changes include better variable names and extracted helper functions.',
        code: code.replace(/const /g, 'const ').trim(),
      };
    }

    if (lowerQuery.includes('explain')) {
      return {
        role: 'assistant',
        content: 'This code defines a React component that renders a welcome message. It uses TypeScript for type safety and Tailwind CSS for styling. The component is exported as the default export, making it easy to import in other files.',
      };
    }

    if (lowerQuery.includes('test')) {
      return {
        role: 'assistant',
        content: 'Here\'s a test suite for your component using Jest and React Testing Library:',
        code: `import { render, screen } from '@testing-library/react';
import Example from './Example';

describe('Example Component', () => {
  it('renders welcome message', () => {
    render(<Example />);
    expect(screen.getByText(/Welcome to Cursor Clone/i)).toBeInTheDocument();
  });

  it('renders description text', () => {
    render(<Example />);
    expect(screen.getByText(/Start editing your code/i)).toBeInTheDocument();
  });
});`,
      };
    }

    if (lowerQuery.includes('state') || lowerQuery.includes('hook')) {
      return {
        role: 'assistant',
        content: 'I\'ve added state management using React hooks. This allows your component to handle user interactions and dynamic data.',
        code: `import React, { useState } from 'react';

export default function Example() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Cursor Clone</h1>
      <p className="mt-2">Start editing your code with AI assistance!</p>
      <div className="mt-4">
        <p>Count: {count}</p>
        <button 
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
      </div>
    </div>
  );
}`,
      };
    }

    return {
      role: 'assistant',
      content: 'I can help you with that! Here are some suggestions:\n\n• Use descriptive variable names\n• Add proper TypeScript types\n• Follow React best practices\n• Implement error handling\n• Add comments for complex logic\n\nCould you provide more details about what you\'d like me to help with?',
    };
  };

  const handleCopy = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-gray-800">
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <h2 className="text-lg font-semibold">AI Assistant</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-full rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-100'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              {message.code && (
                <div className="mt-2 relative">
                  <pre className="bg-gray-900 p-3 rounded text-xs overflow-x-auto">
                    <code>{message.code}</code>
                  </pre>
                  <button
                    onClick={() => handleCopy(message.code!, index)}
                    className="absolute top-2 right-2 p-1 bg-gray-800 rounded hover:bg-gray-700"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI to help with your code..."
            className="flex-1 bg-gray-700 text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Try: &quot;Add a button&quot;, &quot;Refactor this code&quot;, &quot;Explain this&quot;, &quot;Add state&quot;
        </p>
      </div>
    </div>
  );
}

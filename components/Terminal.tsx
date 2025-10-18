'use client';

import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, X } from 'lucide-react';

export default function Terminal() {
  const [output, setOutput] = useState<string[]>([
    '$ Welcome to Cursor Clone Terminal',
    '$ Type commands below (simulated terminal)',
    '',
  ]);
  const [input, setInput] = useState('');
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    
    if (!trimmedCmd) {
      setOutput((prev) => [...prev, '$ ']);
      return;
    }

    setOutput((prev) => [...prev, `$ ${trimmedCmd}`]);

    setTimeout(() => {
      const response = executeCommand(trimmedCmd);
      setOutput((prev) => [...prev, response, '']);
    }, 100);
  };

  const executeCommand = (cmd: string): string => {
    const parts = cmd.split(' ');
    const command = parts[0].toLowerCase();

    switch (command) {
      case 'help':
        return `Available commands:
  help     - Show this help message
  clear    - Clear the terminal
  ls       - List files
  pwd      - Print working directory
  echo     - Echo text
  date     - Show current date
  whoami   - Show current user`;

      case 'clear':
        setOutput(['']);
        return '';

      case 'ls':
        return `src/
  components/
    Button.tsx
    Card.tsx
  utils/
    helpers.ts
  App.tsx
example.tsx
package.json`;

      case 'pwd':
        return '/workspace/my-app';

      case 'echo':
        return parts.slice(1).join(' ');

      case 'date':
        return new Date().toString();

      case 'whoami':
        return 'developer';

      case 'npm':
        if (parts[1] === 'install') {
          return '✓ Dependencies installed successfully';
        }
        if (parts[1] === 'run' && parts[2] === 'dev') {
          return '✓ Development server started on http://localhost:3000';
        }
        if (parts[1] === 'run' && parts[2] === 'build') {
          return '✓ Build completed successfully';
        }
        return 'npm: command not found. Try: npm install, npm run dev, npm run build';

      case 'git':
        if (parts[1] === 'status') {
          return `On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean`;
        }
        if (parts[1] === 'log') {
          return `commit abc123 (HEAD -> main)
Author: Developer <dev@example.com>
Date:   ${new Date().toDateString()}

    Initial commit`;
        }
        return 'git: command not found. Try: git status, git log';

      default:
        return `Command not found: ${command}. Type 'help' for available commands.`;
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div className="h-10 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4" />
          <span className="text-sm font-medium">Terminal</span>
        </div>
        <button className="p-1 hover:bg-gray-700 rounded">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div
        ref={outputRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm text-green-400"
      >
        {output.map((line, index) => (
          <div key={index} className="whitespace-pre-wrap">
            {line}
          </div>
        ))}
        <div className="flex items-center">
          <span className="text-blue-400">$ </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent outline-none ml-2 text-green-400"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}

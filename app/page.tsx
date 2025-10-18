'use client';

import { useState } from 'react';
import Editor from '@/components/Editor';
import FileTree from '@/components/FileTree';
import AIChat from '@/components/AIChat';
import Terminal from '@/components/Terminal';
import { FileCode2, MessageSquare, Terminal as TerminalIcon, Settings } from 'lucide-react';

export default function Home() {
  const [activeFile, setActiveFile] = useState<string | null>('example.tsx');
  const [fileContent, setFileContent] = useState<string>(`import React from 'react';

export default function Example() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Cursor Clone</h1>
      <p className="mt-2">Start editing your code with AI assistance!</p>
    </div>
  );
}`);
  const [showChat, setShowChat] = useState(true);
  const [showTerminal, setShowTerminal] = useState(true);

  const handleFileSelect = (fileName: string, content: string) => {
    setActiveFile(fileName);
    setFileContent(content);
  };

  const handleCodeChange = (value: string | undefined) => {
    if (value !== undefined) {
      setFileContent(value);
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      <div className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-blue-400" />
            <h1 className="text-lg font-semibold">Cursor Clone</h1>
          </div>
        </div>
        <FileTree onFileSelect={handleFileSelect} activeFile={activeFile} />
      </div>

      <div className="flex-1 flex flex-col">
        <div className="h-12 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            {activeFile && (
              <div className="flex items-center gap-2 px-3 py-1 bg-gray-700 rounded">
                <FileCode2 className="w-4 h-4" />
                <span className="text-sm">{activeFile}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowChat(!showChat)}
              className={`p-2 rounded hover:bg-gray-700 ${showChat ? 'bg-gray-700' : ''}`}
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowTerminal(!showTerminal)}
              className={`p-2 rounded hover:bg-gray-700 ${showTerminal ? 'bg-gray-700' : ''}`}
            >
              <TerminalIcon className="w-4 h-4" />
            </button>
            <button className="p-2 rounded hover:bg-gray-700">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className={`flex-1 ${showChat ? 'w-2/3' : 'w-full'}`}>
            <div className={`h-full ${showTerminal ? 'h-2/3' : 'h-full'}`}>
              <Editor
                value={fileContent}
                onChange={handleCodeChange}
                language="typescript"
              />
            </div>
            {showTerminal && (
              <div className="h-1/3 border-t border-gray-700">
                <Terminal />
              </div>
            )}
          </div>

          {showChat && (
            <div className="w-1/3 border-l border-gray-700">
              <AIChat currentCode={fileContent} onCodeUpdate={setFileContent} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

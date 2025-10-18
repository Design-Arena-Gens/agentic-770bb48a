'use client';

import { useState } from 'react';
import { FileCode2, Folder, ChevronRight, ChevronDown } from 'lucide-react';

interface FileTreeProps {
  onFileSelect: (fileName: string, content: string) => void;
  activeFile: string | null;
}

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
}

const sampleFiles: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      {
        name: 'components',
        type: 'folder',
        children: [
          {
            name: 'Button.tsx',
            type: 'file',
            content: `export default function Button({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      {children}
    </button>
  );
}`,
          },
          {
            name: 'Card.tsx',
            type: 'file',
            content: `export default function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <div>{children}</div>
    </div>
  );
}`,
          },
        ],
      },
      {
        name: 'utils',
        type: 'folder',
        children: [
          {
            name: 'helpers.ts',
            type: 'file',
            content: `export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}`,
          },
        ],
      },
      {
        name: 'App.tsx',
        type: 'file',
        content: `import React from 'react';
import Button from './components/Button';
import Card from './components/Card';

export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">My Application</h1>
      <Card title="Welcome">
        <p>This is a sample application built with React and TypeScript.</p>
        <Button onClick={() => alert('Hello!')}>Click Me</Button>
      </Card>
    </div>
  );
}`,
      },
    ],
  },
  {
    name: 'example.tsx',
    type: 'file',
    content: `import React from 'react';

export default function Example() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Cursor Clone</h1>
      <p className="mt-2">Start editing your code with AI assistance!</p>
    </div>
  );
}`,
  },
  {
    name: 'package.json',
    type: 'file',
    content: `{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^14.0.0"
  }
}`,
  },
];

function FileTreeNode({
  node,
  onFileSelect,
  activeFile,
  depth = 0,
}: {
  node: FileNode;
  onFileSelect: (fileName: string, content: string) => void;
  activeFile: string | null;
  depth?: number;
}) {
  const [isOpen, setIsOpen] = useState(depth === 0);

  const handleClick = () => {
    if (node.type === 'folder') {
      setIsOpen(!isOpen);
    } else if (node.content) {
      onFileSelect(node.name, node.content);
    }
  };

  const isActive = activeFile === node.name;

  return (
    <div>
      <div
        className={`flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-gray-700 ${
          isActive ? 'bg-gray-700' : ''
        }`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={handleClick}
      >
        {node.type === 'folder' ? (
          <>
            {isOpen ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
            <Folder className="w-4 h-4 text-blue-400" />
          </>
        ) : (
          <>
            <div className="w-4" />
            <FileCode2 className="w-4 h-4 text-gray-400" />
          </>
        )}
        <span className="text-sm">{node.name}</span>
      </div>
      {node.type === 'folder' && isOpen && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTreeNode
              key={index}
              node={child}
              onFileSelect={onFileSelect}
              activeFile={activeFile}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FileTree({ onFileSelect, activeFile }: FileTreeProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      {sampleFiles.map((node, index) => (
        <FileTreeNode
          key={index}
          node={node}
          onFileSelect={onFileSelect}
          activeFile={activeFile}
        />
      ))}
    </div>
  );
}

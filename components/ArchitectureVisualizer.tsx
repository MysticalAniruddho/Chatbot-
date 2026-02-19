
import React, { useState, useRef, useEffect } from 'react';
import { ArchitectureNode, ArchitectureEdge, NodeType } from '../types';
import { reviewArchitecture } from '../services/geminiService';

const NODE_COLORS: Record<NodeType, string> = {
  nlu: 'blue',
  dm: 'violet',
  rg: 'emerald',
  api: 'amber',
  db: 'rose',
  user: 'indigo',
  channel: 'cyan'
};

const ArchitectureVisualizer: React.FC = () => {
  const [nodes, setNodes] = useState<ArchitectureNode[]>([
    { id: '1', label: 'NLU Engine', description: 'Intent/Entity Parsing', type: 'nlu', x: 200, y: 300, tasks: ['Classification'] },
    { id: '2', label: 'Dialogue Manager', description: 'Brain of the Bot', type: 'dm', x: 500, y: 300, tasks: ['State Management'] },
    { id: '3', label: 'Response Gen', description: 'LLM Synthesis', type: 'rg', x: 800, y: 300, tasks: ['Prompting'] },
  ]);
  const [edges, setEdges] = useState<ArchitectureEdge[]>([
    { id: 'e1', source: '1', target: '2' },
    { id: 'e2', source: '2', target: '3' },
  ]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isAddingConnection, setIsAddingConnection] = useState<string | null>(null);
  const [aiReview, setAiReview] = useState<string | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  const addNode = (type: NodeType) => {
    const newNode: ArchitectureNode = {
      id: Math.random().toString(36).substr(2, 9),
      label: `New ${type.toUpperCase()}`,
      description: 'System Component',
      type,
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 200,
      tasks: []
    };
    setNodes([...nodes, newNode]);
    setSelectedNodeId(newNode.id);
  };

  const handleNodeDrag = (e: React.DragEvent, id: string) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 75; // 75 is half width
    const y = e.clientY - rect.top - 50; // 50 is half height
    
    setNodes(nodes.map(n => n.id === id ? { ...n, x, y } : n));
  };

  const deleteNode = (id: string) => {
    setNodes(nodes.filter(n => n.id !== id));
    setEdges(edges.filter(e => e.source !== id && e.target !== id));
    setSelectedNodeId(null);
  };

  const toggleConnectionMode = (id: string) => {
    if (isAddingConnection === id) {
      setIsAddingConnection(null);
    } else if (isAddingConnection) {
      // Connect!
      const edgeExists = edges.find(e => (e.source === isAddingConnection && e.target === id));
      if (!edgeExists && isAddingConnection !== id) {
        setEdges([...edges, { id: `e-${Date.now()}`, source: isAddingConnection, target: id }]);
      }
      setIsAddingConnection(null);
    } else {
      setIsAddingConnection(id);
    }
  };

  const requestAiReview = async () => {
    setIsReviewing(true);
    setAiReview(null);
    const review = await reviewArchitecture(nodes, edges);
    setAiReview(review);
    setIsReviewing(false);
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  return (
    <div className="flex h-full relative overflow-hidden">
      {/* Canvas Area */}
      <div 
        ref={canvasRef}
        className="flex-1 bg-slate-950/20 relative cursor-crosshair overflow-hidden"
        onDragOver={(e) => e.preventDefault()}
      >
        <svg className="absolute inset-0 pointer-events-none w-full h-full">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orientation="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
            </marker>
          </defs>
          {edges.map(edge => {
            const s = nodes.find(n => n.id === edge.source);
            const t = nodes.find(n => n.id === edge.target);
            if (!s || !t) return null;
            return (
              <line 
                key={edge.id}
                x1={s.x + 80} y1={s.y + 40}
                x2={t.x + 80} y2={t.y + 40}
                stroke="#475569"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
                className="opacity-50"
              />
            );
          })}
        </svg>

        {nodes.map(node => (
          <div
            key={node.id}
            draggable
            onDragEnd={(e) => handleNodeDrag(e, node.id)}
            onClick={() => setSelectedNodeId(node.id)}
            style={{ left: node.x, top: node.y }}
            className={`absolute w-40 p-4 rounded-xl glass-effect border-2 transition-all cursor-move select-none ${
              selectedNodeId === node.id ? `border-${NODE_COLORS[node.type]}-500 shadow-lg scale-105` : 'border-slate-800 hover:border-slate-600'
            } ${isAddingConnection === node.id ? 'animate-pulse ring-4 ring-blue-500/50' : ''}`}
          >
            <div className={`w-full h-1.5 rounded-full mb-3 bg-${NODE_COLORS[node.type]}-500`}></div>
            <h4 className="text-xs font-bold text-slate-100 truncate">{node.label}</h4>
            <p className="text-[10px] text-slate-500 truncate">{node.type.toUpperCase()}</p>
            
            <button 
              onClick={(e) => { e.stopPropagation(); toggleConnectionMode(node.id); }}
              className="absolute -right-2 top-1/2 -translate-y-1/2 w-5 h-5 bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Inspector Sidebar */}
      <div className="w-80 glass-effect border-l border-slate-800 flex flex-col p-6 z-20">
        <h2 className="text-lg font-bold text-white mb-6">Component Studio</h2>
        
        {selectedNode ? (
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Label</label>
              <input 
                type="text" 
                value={selectedNode.label}
                onChange={(e) => setNodes(nodes.map(n => n.id === selectedNodeId ? {...n, label: e.target.value} : n))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm mt-1 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Type</label>
              <select 
                value={selectedNode.type}
                onChange={(e) => setNodes(nodes.map(n => n.id === selectedNodeId ? {...n, type: e.target.value as NodeType} : n))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm mt-1 focus:ring-1 focus:ring-blue-500 outline-none"
              >
                {Object.keys(NODE_COLORS).map(type => (
                  <option key={type} value={type}>{type.toUpperCase()}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
              <textarea 
                value={selectedNode.description}
                onChange={(e) => setNodes(nodes.map(n => n.id === selectedNodeId ? {...n, description: e.target.value} : n))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm mt-1 h-20 outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div className="flex space-x-2 pt-4 border-t border-slate-800">
              <button 
                onClick={() => deleteNode(selectedNodeId!)}
                className="flex-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 py-2 rounded-lg text-xs font-bold transition-all border border-rose-500/30"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4 opacity-50">
            <svg className="w-12 h-12 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
            <p className="text-xs text-slate-500">Select a node to edit<br/>or drag components from below</p>
          </div>
        )}

        {/* Toolbar */}
        <div className="mt-auto space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => addNode('api')} className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl border border-slate-700 text-[10px] font-bold flex flex-col items-center space-y-1">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <span>API Integration</span>
            </button>
            <button onClick={() => addNode('db')} className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl border border-slate-700 text-[10px] font-bold flex flex-col items-center space-y-1">
              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              <span>Database</span>
            </button>
            <button onClick={() => addNode('channel')} className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl border border-slate-700 text-[10px] font-bold flex flex-col items-center space-y-1">
              <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
              <span>Messaging</span>
            </button>
            <button onClick={() => addNode('user')} className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl border border-slate-700 text-[10px] font-bold flex flex-col items-center space-y-1">
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
              <span>User Interface</span>
            </button>
          </div>

          <button 
            onClick={requestAiReview}
            disabled={isReviewing}
            className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white py-3 rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isReviewing ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.288a2 2 0 01-1.645.033l-2.227-.99a2 2 0 00-1.802.166l-2.028 1.352a2 2 0 00-.903 1.23l-1.47 5.147a1 1 0 001.265 1.214l5.12-1.461a2 2 0 001.23-.903l1.352-2.028a2 2 0 00.166-1.802l-.99-2.227a2 2 0 01.033-1.646l.288-.627a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022L13.29 4.412a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.288a2 2 0 01-1.645.033l-2.227-.99a2 2 0 00-1.802.166l-2.028 1.352a2 2 0 00-.903 1.23l-1.47 5.147a1 1 0 001.265 1.214l5.12-1.461a2 2 0 001.23-.903l1.352-2.028a2 2 0 00.166-1.802l-.99-2.227a2 2 0 01.033-1.646l.288-.627a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022L13.29 4.412a2 2 0 00-1.022-.547z" />
              </svg>
            )}
            <span>Gemini Architecture Review</span>
          </button>
        </div>
      </div>

      {/* AI Review Toast/Modal */}
      {aiReview && (
        <div className="absolute bottom-8 left-8 right-88 max-w-lg z-50 animate-in slide-in-from-bottom duration-500">
          <div className="bg-slate-900 border border-blue-500/50 rounded-2xl p-6 shadow-2xl relative">
            <button onClick={() => setAiReview(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-100">AI Architect Insights</h3>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap prose prose-invert prose-xs">
              {aiReview}
            </div>
          </div>
        </div>
      )}

      {/* Connection Mode Helper */}
      {isAddingConnection && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full text-xs font-bold shadow-2xl animate-bounce z-30">
          Select target node to connect...
        </div>
      )}
    </div>
  );
};

export default ArchitectureVisualizer;

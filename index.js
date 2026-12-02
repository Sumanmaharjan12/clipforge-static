import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Film, Scissors, Upload, Youtube, Settings, Play, Pause, Download, 
  Trash2, RefreshCw, CheckCircle2, AlertCircle, Clock, Sparkles, 
  Share2, Shield, Eye, FileText, ChevronRight, ArrowRight, Layers,
  Sliders, HardDrive, Check, X, Menu, ExternalLink, Calendar
}
from 'lucide-react';

// Mock API service for local/standalone running without a separate express backend out of box, or mirroring full-stack behavior
const STORAGE_KEY = 'clipforge_state_v1';

const initialProjects = [
  {
    id: 'proj-1',
    title: 'Building a SaaS in 72 Hours (Live Stream)',
    duration: '1h 42m',
    status: 'Ready',
    clipsCount: 6,
    createdAt: '2025-02-18',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    transcript: [
      { start: 0, end: 5, text: "Welcome back everyone, today we are building a full SaaS application from scratch in 72 hours." },
      { start: 12, end: 25, text: "The biggest challenge is setting up authentication and video processing pipelines without losing your mind." },
      { start: 45, end: 60, text: "Look at this clean Tailwind UI! It literally takes seconds to scaffold modern components." },
      { start: 90, end: 110, text: "If you want to scale to 100k users, you need a solid job queue like BullMQ and Redis." }
    ],
    clips: [
      {
        id: 'clip-1',
        title: 'Building SaaS in 72 Hours 🚀',
        hook: 'Can you build a whole startup in 3 days?',
        start: 0,
        end: 15,
        viralityScore: 94,
        reason: 'Strong hook, high energy intro, great pacing for TikTok/Shorts',
        aspectRatio: '9:16',
        captionStyle: 'neon',
        status: 'Rendered',
        progress: 100,
        downloadUrl: '#'
      },
      {
        id: 'clip-2',
        title: 'The Secret to Scalable Architecture',
        hook: 'Want 100k users? Watch this.',
        start: 90,
        end: 110,
        viralityScore: 89,
        reason: 'Educational and high value advice, keeps viewer retention',
        aspectRatio: '9:16',
        captionStyle: 'classic',
        status: 'Rendered',
        progress: 100,
        downloadUrl: '#'
      }
    ]
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialProjects;
  });
  const [currentProject, setCurrentProject] = useState(null);
  const [isYoutubeConnected, setIsYoutubeConnected] = useState(false);
  const [youtubeAccount, setYoutubeAccount] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const notify = (msg, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const connectYoutube = () => {
    setIsYoutubeConnected(true);
    setYoutubeAccount({
      name: 'CodeCraft Channel',
      subscribers: '42.5K',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    });
    notify('Successfully connected to YouTube channel via OAuth 2.0!');
  };

  const disconnectYoutube = () => {
    setIsYoutubeConnected(false);
    setYoutubeAccount(null);
    notify('Disconnected YouTube account and revoked access tokens.', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Toast notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`pointer-events-auto px-4 py-3 rounded-xl shadow-2xl border flex items-center gap-3 backdrop-blur-md animate-bounce ${n.type === 'success' ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-200' : 'bg-slate-900/90 border-slate-700 text-slate-200'}`}>
            {n.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-indigo-400" />}
            <span className="text-sm font-medium">{n.msg}</span>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">ClipForge</h1>
            <p className="text-xs text-slate-400">AI Video Repurposing & YouTube Auto-Poster</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button onClick={() => { setActiveTab('dashboard'); setCurrentProject(null); }} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'dashboard' && !currentProject ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>Projects</button>
          <button onClick={() => setActiveTab('new')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'new' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>New Project</button>
          <button onClick={() => setActiveTab('settings')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>YouTube Integration</button>
        </nav>

        <div className="flex items-center gap-4">
          {isYoutubeConnected ? (
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
              <img src={youtubeAccount.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border border-indigo-500" />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold leading-none">{youtubeAccount.name}</p>
                <p className="text-[10px] text-emerald-400 font-medium leading-none mt-1">Connected (OAuth 2.0)</p>
              </div>
            </div>
          ) : (
            <button onClick={connectYoutube} className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition shadow-lg shadow-red-600/20">
              <Youtube className="w-4 h-4" /> Sign in with Google
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {activeTab === 'dashboard' && !currentProject && (
          <DashboardView 
            projects={projects} 
            onSelectProject={(proj) => { setCurrentProject(proj); setActiveTab('editor'); }} 
            onNewProject={() => setActiveTab('new')}
            onDeleteProject={(id) => {
              setProjects(projects.filter(p => p.id !== id));
              notify('Project deleted successfully.', 'info');
            }}
          />
        )}

        {activeTab === 'new' && (
          <NewProjectView 
            onProjectCreated={(newProj) => {
              setProjects([newProj, ...projects]);
              setCurrentProject(newProj);
              setActiveTab('editor');
              notify('Video transcribed and AI clips generated successfully!');
            }}
            isYoutubeConnected={isYoutubeConnected}
          />
        )}

        {activeTab === 'editor' && currentProject && (
          <ProjectEditorView 
            project={currentProject} 
            onUpdateProject={(updated) => {
              setCurrentProject(updated);
              setProjects(projects.map(p => p.id === updated.id ? updated : p));
            }}
            onBack={() => { setCurrentProject(null); setActiveTab('dashboard'); }}
            isYoutubeConnected={isYoutubeConnected}
            notify={notify}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView 
            isYoutubeConnected={isYoutubeConnected} 
            youtubeAccount={youtubeAccount}
            onConnect={connectYoutube}
            onDisconnect={disconnectYoutube}
            notify={notify}
          />
        )}
      </main>
    </div>
  );
}

function DashboardView({ projects, onSelectProject, onNewProject, onDeleteProject }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Your Projects</h2>
          <p className="text-slate-400 text-sm mt-1">Manage your video repurposing jobs, transcripts, and generated short clips.</p>
        </div>
        <button onClick={onNewProject} className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/30 transition">
          <Upload className="w-4 h-4" /> New ClipForge Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 border border-slate-800 rounded-3xl bg-slate-900/50">
          <Film className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-300">No projects yet</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1 mb-6">Upload a long video or pick one from your YouTube channel to start generating viral short clips.</p>
          <button onClick={onNewProject} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium">Create First Project</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(proj => (
            <div key={proj.id} className="group bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden transition flex flex-col shadow-xl">
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <span className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur border border-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium text-slate-200">{proj.duration}</span>
                <span className="absolute top-3 right-3 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs px-2.5 py-1 rounded-lg font-medium backdrop-blur">{proj.status}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-base text-slate-100 line-clamp-1 group-hover:text-indigo-400 transition">{proj.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Created {proj.createdAt} • {proj.clips?.length || proj.clipsCount} clips generated</p>
                </div>
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800">
                  <button onClick={() => onSelectProject(proj)} className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-sm font-semibold">
                    Open Studio <ArrowRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => onDeleteProject(proj.id)} className="text-slate-500 hover:text-rose-400 transition p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function NewProjectView({ onProjectCreated, isYoutubeConnected }) {
  const [sourceType, setSourceType] = useState('upload');
  const [videoTitle, setVideoTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [ownershipChecked, setOwnershipChecked] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepText, setStepText] = useState('');

  const handleProcess = (e) => {
    e.preventDefault();
    if (!ownershipChecked) return alert('Please confirm you own this video or have permission.');
    if (!videoTitle) return alert('Please enter a video title.');

    setIsProcessing(true);
    setStepText('Uploading video to secure server...');

    setTimeout(() => {
      setStepText('Running OpenAI Whisper transcription with timestamps...');
      setTimeout(() => {
        setStepText('Analyzing transcript with LLM for viral highlights & hook scoring...');
        setTimeout(() => {
          setIsProcessing(false);
          const newProj = {
            id: 'proj-' + Date.now(),
            title: videoTitle,
            duration: '14:25',
            status: 'Ready',
            createdAt: new Date().toISOString().split('T')[0],
            thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=80',
            transcript: [
              { start: 0, end: 12, text: "Welcome to the ultimate tutorial on modern full-stack engineering." },
              { start: 15, end: 30, text: "Today we break down how FFmpeg and Redis power background video rendering at scale." },
              { start: 45, end: 70, text: "Virality is all about the first three seconds. If you hook them early, your retention skyrockets." }
            ],
            clips: [
              {
                id: 'c-1',
                title: 'The Secret to Viral Retention 🔥',
                hook: 'Want to skyrocket your viewer retention?',
                start: 45,
                end: 70,
                viralityScore: 96,
                reason: 'Powerful actionable advice with immediate payoff',
                aspectRatio: '9:16',
                captionStyle: 'neon',
                status: 'Rendered',
                progress: 100
              },
              {
                id: 'c-2',
                title: 'How FFmpeg Powers Video Pipelines',
                hook: 'Behind the scenes of video rendering',
                start: 15,
                end: 30,
                viralityScore: 91,
                reason: 'High technical curiosity value',
                aspectRatio: '9:16',
                captionStyle: 'classic',
                status: 'Rendered',
                progress: 100
              }
            ]
          };
          onProjectCreated(newProj);
        }, 1500);
      }, 1500);
    }, 1500);
  };

  if (isProcessing) {
    return (
      <div className="max-w-md mx-auto text-center py-24 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/50 flex items-center justify-center mx-auto animate-spin">
          <Sparkles className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold">AI Pipeline in Progress</h3>
          <p className="text-indigo-400 text-sm mt-2 font-medium animate-pulse">{stepText}</p>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full w-2/3 animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Create New ClipForge Project</h2>
        <p className="text-slate-400 text-sm mt-1">Select a video source and let our AI engine find the most viral segments.</p>
      </div>

      <form onSubmit={handleProcess} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <button type="button" onClick={() => setSourceType('upload')} className={`p-4 rounded-2xl border text-left transition flex flex-col gap-2 ${sourceType === 'upload' ? 'bg-indigo-600/10 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
            <Upload className="w-5 h-5 text-indigo-400" />
            <span className="font-semibold text-sm">Upload a file</span>
            <span className="text-xs text-slate-500">MP4, MOV, MKV up to 4GB</span>
          </button>
          <button type="button" onClick={() => setSourceType('youtube')} className={`p-4 rounded-2xl border text-left transition flex flex-col gap-2 ${sourceType === 'youtube' ? 'bg-indigo-600/10 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
            <Youtube className="w-5 h-5 text-red-500" />
            <span className="font-semibold text-sm">My YouTube videos</span>
            <span className="text-xs text-slate-500">Select from connected channel</span>
          </button>
        </div>

        {sourceType === 'upload' ? (
          <div className="border-2 border-dashed border-slate-700 rounded-2xl p-8 text-center bg-slate-950/50 hover:border-indigo-500 transition cursor-pointer relative">
            <input type="file" accept="video/*" onChange={e => setSelectedFile(e.target.files[0])} className="absolute inset-0 opacity-0 cursor-pointer" />
            <HardDrive className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="font-medium text-slate-300">{selectedFile ? selectedFile.name : 'Drag and drop your video file here'}</p>
            <p className="text-xs text-slate-500 mt-1">Supports MP4, MOV, MKV</p>
          </div>
        ) : (
          <div className="space-y-3">
            {!isYoutubeConnected ? (
              <div className="p-4 bg-amber-950/30 border border-amber-500/40 rounded-xl text-amber-200 text-sm flex items-center justify-between">
                <span>Please connect your YouTube account first in the header or settings.</span>
              </div>
            ) : (
              <select className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200">
                <option>Building a SaaS in 72 Hours (Live Stream)</option>
                <option>Advanced Fullstack React & Node Architecture</option>
              </select>
            )}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Project / Video Title</label>
          <input type="text" value={videoTitle} onChange={e => setVideoTitle(e.target.value)} placeholder="e.g. Masterclass on System Design" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500" required />
        </div>

        <div className="flex items-start gap-3 pt-2">
          <input type="checkbox" id="own" checked={ownershipChecked} onChange={e => setOwnershipChecked(e.target.checked)} className="mt-1 w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-950" required />
          <label htmlFor="own" className="text-xs text-slate-400 leading-relaxed">
            I confirm I own this video or have explicit permission to use, edit, and publish it, and agree to YouTube&apos;s Terms of Service.
          </label>
        </div>

        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-indigo-600/30">
          Start AI Clip Generation Pipeline
        </button>
      </form>
    </div>
  );
}

function ProjectEditorView({ project, onUpdateProject, onBack, isYoutubeConnected, notify }) {
  const [activeSubTab, setActiveSubTab] = useState('clips');
  const [selectedClip, setSelectedClip] = useState(project.clips[0] || null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [youtubeModalClip, setYoutubeModalClip] = useState(null);

  const handleUpdateClip = (updatedClip) => {
    const updatedClips = project.clips.map(c => c.id === updatedClip.id ? updatedClip : c);
    onUpdateProject({ ...project, clips: updatedClips });
    setSelectedClip(updatedClip);
    notify('Clip settings updated successfully!');
  };

  const handleAddManualClip = () => {
    const newClip = {
      id: 'clip-' + Date.now(),
      title: 'Custom Highlight Clip',
      hook: 'Watch till the end!',
      start: 10,
      end: 35,
      viralityScore: 85,
      reason: 'User created manual selection',
      aspectRatio: '9:16',
      captionStyle: 'neon',
      status: 'Draft',
      progress: 0
    };
    onUpdateProject({ ...project, clips: [...project.clips, newClip] });
    setSelectedClip(newClip);
    notify('New manual clip added.');
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="bg-slate-900 border border-slate-800 hover:bg-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 transition">
            ← Back to Projects
          </button>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">{project.title}</h2>
            <p className="text-xs text-slate-400">{project.clips.length} clips generated • Duration: {project.duration}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button onClick={() => setActiveSubTab('clips')} className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${activeSubTab === 'clips' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>AI Clips & Editor</button>
          <button onClick={() => setActiveSubTab('transcript')} className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${activeSubTab === 'transcript' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>Full Transcript</button>
        </div>
      </div>

      {activeSubTab === 'clips' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Clips List & Manual Creator */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-200">Generated Clips ({project.clips.length})</h3>
              <button onClick={handleAddManualClip} className="flex items-center gap-1 text-xs bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-3 py-1.5 rounded-lg hover:bg-indigo-600/30 transition">
                + Add Manual Clip
              </button>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {project.clips.map(clip => (
                <div key={clip.id} onClick={() => setSelectedClip(clip)} className={`p-4 rounded-2xl border transition cursor-pointer bg-slate-900 ${selectedClip?.id === clip.id ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-lg' : 'border-slate-800 hover:border-slate-700'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                      Score: {clip.viralityScore}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{clip.start}s - {clip.end}s</span>
                  </div>
                  <h4 className="font-semibold text-sm text-slate-100 line-clamp-1">{clip.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-1">&ldquo;{clip.hook}&rdquo;</p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                    <span className="text-emerald-400 font-medium">{clip.status}</span>
                    <span className="text-indigo-400 hover:underline">Configure &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clip Preview & Customizer Studio */}
          <div className="lg:col-span-2 space-y-6">
            {selectedClip ? (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-white">{selectedClip.title}</h3>
                    <p className="text-xs text-slate-400">Virality Reason: {selectedClip.reason}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => { selectedClip.status = 'Rendered'; selectedClip.progress = 100; handleUpdateClip(selectedClip); notify('Clip rendered via FFmpeg successfully!'); }} className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition">
                      <RefreshCw className="w-3.5 h-3.5" /> Re-Render (FFmpeg)
                    </button>
                    <a href="#" onClick={e => { e.preventDefault(); notify('Downloading MP4 file...'); }} className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-xl transition">
                      <Download className="w-3.5 h-3.5" /> Download MP4
                    </a>
                  </div>
                </div>

                {/* Mock Video Preview Player with burned-in caption style */}
                <div className="relative aspect-[9/16] max-w-xs mx-auto bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex flex-col items-center justify-center p-6 text-center shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-indigo-950/20 to-slate-950"></div>
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-lg text-[10px] text-slate-300 font-mono">
                    {selectedClip.aspectRatio} • {selectedClip.captionStyle} captions
                  </div>
                  <button onClick={() => setIsPlaying(!isPlaying)} className="w-14 h-14 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center shadow-xl z-10 transition hover:scale-105">
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                  </button>
                  <div className="absolute bottom-8 left-4 right-4 z-10">
                    <span className={`px-3 py-1.5 rounded-xl font-bold text-sm tracking-wide shadow-lg ${selectedClip.captionStyle === 'neon' ? 'bg-black/80 text-yellow-300 border border-yellow-400/50' : 'bg-white text-black'}`}>
                      &ldquo;{selectedClip.hook}&rdquo;
                    </span>
                  </div>
                </div>

                {/* Timeline & Handles */}
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Timeline Trimmer (Start / End)</span>
                    <span className="font-mono text-indigo-400">{selectedClip.start}s &mdash; {selectedClip.end}s</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-500 font-mono">0s</span>
                    <input type="range" min="0" max="120" value={selectedClip.start} onChange={e => handleUpdateClip({ ...selectedClip, start: Number(e.target.value) })} className="w-full accent-indigo-500" />
                    <span className="text-xs text-slate-500 font-mono">120s</span>
                  </div>
                </div>

                {/* Options per clip */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Aspect Ratio</label>
                    <select value={selectedClip.aspectRatio} onChange={e => handleUpdateClip({ ...selectedClip, aspectRatio: e.target.value })} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200">
                      <option value="9:16">9:16 (TikTok, Reels, YouTube Shorts)</option>
                      <option value="1:1">1:1 (Square - Instagram Feed)</option>
                      <option value="16:9">16:9 (Horizontal - YouTube Main)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Auto-Captions Style</label>
                    <select value={selectedClip.captionStyle} onChange={e => handleUpdateClip({ ...selectedClip, captionStyle: e.target.value })} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200">
                      <option value="neon">Neon Yellow Highlight (Hormozi style)</option>
                      <option value="classic">Classic White Box</option>
                      <option value="minimal">Minimal Clean</option>
                    </select>
                  </div>
                </div>

                {/* Direct YouTube Upload button */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-200">Publish Directly to YouTube</p>
                    <p className="text-[11px] text-slate-400">Upload instantly as a Short with custom title and metadata.</p>
                  </div>
                  <button onClick={() => setYoutubeModalClip(selectedClip)} className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-red-600/20">
                    <Youtube className="w-4 h-4" /> Post to YouTube
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-32 bg-slate-900 border border-slate-800 rounded-3xl">
                <p className="text-sm text-slate-400">Select a clip on the left to configure and preview.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="font-bold text-base">Full Video Transcript with Timestamps</h3>
          <div className="space-y-3">
            {project.transcript.map((t, idx) => (
              <div key={idx} className="flex items-start gap-4 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <span className="text-xs font-mono bg-indigo-600/20 text-indigo-400 px-2.5 py-1 rounded-lg border border-indigo-500/30">{t.start}s - {t.end}s</span>
                <p className="text-sm text-slate-200 mt-0.5">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* YouTube Publish Modal */}
      {youtubeModalClip && (
        <YoutubePublishModal 
          clip={youtubeModalClip} 
          isYoutubeConnected={isYoutubeConnected} 
          onClose={() => setYoutubeModalClip(null)} 
          notify={notify}
        />
      )}
    </div>
  );
}

function YoutubePublishModal({ clip, isYoutubeConnected, onClose, notify }) {
  const [title, setTitle] = useState(clip.title + ' #Shorts');
  const [desc, setDesc] = useState(clip.reason + '\n\nCreated with ClipForge AI.');
  const [visibility, setVisibility] = useState('private');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!isYoutubeConnected) return alert('Please connect YouTube in header.');
    setIsUploading(true);
    setUploadProgress(20);

    setTimeout(() => {
      setUploadProgress(70);
      setTimeout(() => {
        setUploadProgress(100);
        setIsUploading(false);
        notify('Successfully published clip to YouTube channel as Short!');
        onClose();
      }, 1000);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Youtube className="w-6 h-6 text-red-500" />
            <h3 className="font-bold text-lg">Publish to YouTube Studio</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isUploading ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-500 border-t-transparent animate-spin mx-auto"></div>
            <p className="font-semibold text-sm text-slate-200">Uploading clip to YouTube ({uploadProgress}%)...</p>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-red-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Video Title</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100" required />
              <p className="text-[10px] text-slate-500 mt-1">#Shorts automatically added for vertical short-form recommendation.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Tags</label>
              <textarea rows="3" value={desc} onChange={e => setDesc(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100"></textarea>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Visibility</label>
              <select value={visibility} onChange={e => setVisibility(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                <option value="private">Private (Recommended for unverified apps audit)</option>
                <option value="unlisted">Unlisted</option>
                <option value="public">Public</option>
              </select>
              <p className="text-[10px] text-amber-400/90 mt-1">
                Note: Unverified API projects may lock uploads to Private until Google completes your project API audit.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white">Cancel</button>
              <button type="submit" className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-red-600/30 transition">
                Confirm & Upload
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function SettingsView({ isYoutubeConnected, youtubeAccount, onConnect, onDisconnect, notify }) {
  return (
    <div className="max-w-2xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">YouTube Integration & Security</h2>
        <p className="text-slate-400 text-sm mt-1">Manage your Google OAuth credentials and channel permissions securely.</p>
      </div>

      <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
        {isYoutubeConnected ? (
          <div className="flex items-center gap-4">
            <img src={youtubeAccount.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500" />
            <div>
              <h3 className="font-bold text-base text-slate-100">{youtubeAccount.name}</h3>
              <p className="text-xs text-slate-400">Subscribers: {youtubeAccount.subscribers} • Scopes: youtube.upload, youtube.readonly</p>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="font-bold text-base text-slate-100">Not Connected</h3>
            <p className="text-xs text-slate-400">Connect your channel to publish clips directly.</p>
          </div>
        )}

        {isYoutubeConnected ? (
          <button onClick={onDisconnect} className="bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 border border-rose-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition">
            Disconnect YouTube
          </button>
        ) : (
          <button onClick={onConnect} className="bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2">
            <Youtube className="w-4 h-4" /> Connect Channel
          </button>
        )}
      </div>

      <div className="border-t border-slate-800 pt-6 space-y-4">
        <h3 className="font-semibold text-sm text-slate-200">Security & Data Privacy</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          ClipForge encrypts your OAuth refresh tokens using AES-256 encryption before storing them in the database. Source files and rendered clips are automatically purged after 7 days to preserve storage and privacy.
        </p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

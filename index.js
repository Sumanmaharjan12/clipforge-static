import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Film, Scissors, Upload, Youtube, Settings, Play, Pause, Download, 
  Trash2, RefreshCw, CheckCircle2, AlertCircle, Clock, Sparkles, 
  Share2, Shield, Eye, FileText, ChevronRight, ArrowRight, Layers,
  Sliders, HardDrive, Check, X, Menu, ExternalLink, Calendar
}
from 'lucide-react';

const STORAGE_KEY = 'clipforge_state_v2';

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
  const [isYoutubeConnected, setIsYoutubeConnected] = useState(true);
  const [youtubeAccount, setYoutubeAccount] = useState({
    name: 'CodeCraft Channel',
    subscribers: '42.5K',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  });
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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Toast notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`pointer-events-auto px-5 py-3.5 rounded-2xl shadow-2xl border flex items-center gap-3 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5 duration-300 ${n.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200 shadow-emerald-950/50' : 'bg-slate-900/95 border-slate-700/80 text-slate-200'}`}>
            {n.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> : <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0" />}
            <span className="text-sm font-semibold tracking-wide">{n.msg}</span>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-xl sticky top-0 z-40 px-6 py-4 flex items-center justify-between shadow-lg shadow-slate-950/20">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveTab('dashboard'); setCurrentProject(null); }}>
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-pink-600 flex items-center justify-center shadow-lg shadow-indigo-600/30 ring-1 ring-white/20">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">ClipFinder AI</h1>
            <p className="text-[11px] font-medium text-indigo-400 tracking-wider uppercase">Next-Gen Virality Suite</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/60 border border-slate-800/80 p-1.5 rounded-2xl shadow-inner">
          <button onClick={() => { setActiveTab('dashboard'); setCurrentProject(null); }} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === 'dashboard' && !currentProject ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/40 ring-1 ring-white/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>Projects</button>
          <button onClick={() => setActiveTab('new')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === 'new' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/40 ring-1 ring-white/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>New Project</button>
          <button onClick={() => setActiveTab('settings')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/40 ring-1 ring-white/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>YouTube Integration</button>
        </nav>

        <div className="flex items-center gap-4">
          {isYoutubeConnected && youtubeAccount ? (
            <div className="flex items-center gap-3 bg-slate-950/80 border border-slate-800 px-3.5 py-1.5 rounded-full shadow-md">
              <img src={youtubeAccount.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover border border-indigo-500 shadow" />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold leading-none text-slate-200">{youtubeAccount.name}</p>
                <p className="text-[10px] text-emerald-400 font-bold leading-none mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Connected OAuth 2.0
                </p>
              </div>
            </div>
          ) : (
            <button onClick={connectYoutube} className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 shadow-lg shadow-red-600/25">
              <Youtube className="w-4 h-4" /> Sign in with Google
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 animate-in fade-in duration-500">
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

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 px-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} ClipFinder AI Suite. Powered by Advanced Whisper & LLM Virality Models.</p>
      </footer>
    </div>
  );
}

function DashboardView({ projects, onSelectProject, onNewProject, onDeleteProject }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-900 border border-slate-800/80 p-8 rounded-3xl shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold mb-3 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" /> AI Repurposing Studio
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">Your Projects</h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">Manage your video repurposing jobs, transcripts, and generated short clips optimized for TikTok, Reels, and Shorts.</p>
        </div>
        <button onClick={onNewProject} className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-6 py-3.5 rounded-2xl font-bold shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:scale-[1.02] shrink-0">
          <Upload className="w-4 h-4" /> New ClipFinder Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-24 border border-slate-800 rounded-3xl bg-slate-900/40 backdrop-blur">
          <Film className="w-14 h-14 text-slate-600 mx-auto mb-4 animate-bounce" />
          <h3 className="text-xl font-bold text-slate-200">No projects yet</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto mt-2 mb-6">Upload a long video or pick one from your YouTube channel to start generating viral short clips.</p>
          <button onClick={onNewProject} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/30 transition">Create First Project</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(proj => (
            <div key={proj.id} className="group bg-slate-900/80 border border-slate-800/90 hover:border-indigo-500/60 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1">
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <span className="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur-md border border-slate-700/80 text-xs px-3 py-1 rounded-xl font-bold text-slate-200 shadow">{proj.duration}</span>
                <span className="absolute top-3 right-3 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs px-3 py-1 rounded-xl font-bold backdrop-blur-md shadow">{proj.status}</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-100 line-clamp-1 group-hover:text-indigo-400 transition-colors">{proj.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Created {proj.createdAt} • <span className="text-indigo-300 font-semibold">{proj.clips?.length || proj.clipsCount} clips</span>
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800/80">
                  <button onClick={() => onSelectProject(proj)} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-bold group-hover:translate-x-1 transition-transform">
                    Open Studio <ArrowRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => onDeleteProject(proj.id)} className="text-slate-500 hover:text-rose-400 transition-colors p-2 rounded-xl hover:bg-rose-500/10">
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
  const [ownershipChecked, setOwnershipChecked] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepText, setStepText] = useState('');

  const handleProcess = (e) => {
    e.preventDefault();
    if (!ownershipChecked) return alert('Please confirm ownership.');
    if (!videoTitle) return alert('Please enter a title.');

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
            duration: '18:40',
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
        }, 1200);
      }, 1200);
    }, 1200);
  };

  if (isProcessing) {
    return (
      <div className="max-w-md mx-auto text-center py-28 space-y-6 animate-in fade-in duration-300">
        <div className="w-20 h-20 rounded-3xl bg-indigo-600/20 border border-indigo-500/50 flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/20 animate-spin">
          <Sparkles className="w-10 h-10 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-2xl font-extrabold">AI Pipeline in Progress</h3>
          <p className="text-indigo-400 text-sm mt-2 font-bold animate-pulse">{stepText}</p>
        </div>
        <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-3 overflow-hidden p-0.5">
          <div className="bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 h-full rounded-full w-3/4 animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Create New ClipFinder Project</h2>
        <p className="text-slate-400 text-sm mt-1">Select a video source and let our AI engine find the most viral segments.</p>
      </div>

      <form onSubmit={handleProcess} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <button type="button" onClick={() => setSourceType('upload')} className={`p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col gap-2.5 ${sourceType === 'upload' ? 'bg-indigo-600/10 border-indigo-500 text-white shadow-lg shadow-indigo-600/10 ring-1 ring-indigo-500/30' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
            <Upload className="w-5 h-5 text-indigo-400" />
            <span className="font-bold text-sm text-slate-200">Upload a file</span>
            <span className="text-xs text-slate-500">MP4, MOV, MKV up to 4GB</span>
          </button>
          <button type="button" onClick={() => setSourceType('youtube')} className={`p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col gap-2.5 ${sourceType === 'youtube' ? 'bg-indigo-600/10 border-indigo-500 text-white shadow-lg shadow-indigo-600/10 ring-1 ring-indigo-500/30' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
            <Youtube className="w-5 h-5 text-red-500" />
            <span className="font-bold text-sm text-slate-200">My YouTube videos</span>
            <span className="text-xs text-slate-500">Select from connected channel</span>
          </button>
        </div>

        {sourceType === 'upload' ? (
          <div className="border-2 border-dashed border-slate-700/80 rounded-3xl p-10 text-center bg-slate-950/40 hover:border-indigo-500 transition-all cursor-pointer relative group">
            <input type="file" accept="video/*" onChange={e => setSelectedFile(e.target.files[0])} className="absolute inset-0 opacity-0 cursor-pointer" />
            <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <HardDrive className="w-7 h-7 text-indigo-400" />
            </div>
            <p className="font-bold text-slate-200 text-base">{selectedFile ? selectedFile.name : 'Drag and drop your video file here'}</p>
            <p className="text-xs text-slate-400 mt-1">Supports MP4, MOV, MKV with automatic audio track extraction</p>
          </div>
        ) : (
          <div className="space-y-3">
            {!isYoutubeConnected ? (
              <div className="p-4 bg-amber-950/30 border border-amber-500/40 rounded-2xl text-amber-200 text-sm">
                Please connect your YouTube account first in settings.
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Select Video from Channel</label>
                <select className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                  <option>Building a SaaS in 72 Hours (Live Stream)</option>
                  <option>Advanced Fullstack React & Node Architecture Masterclass</option>
                </select>
              </div>
            )}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-2 tracking-wide uppercase">Project / Video Title</label>
          <input type="text" value={videoTitle} onChange={e => setVideoTitle(e.target.value)} placeholder="e.g. Masterclass on System Design & Microservices" className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl px-4.5 py-3.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all" required />
        </div>

        <div className="flex items-start gap-3 pt-2">
          <input type="checkbox" id="own" checked={ownershipChecked} onChange={e => setOwnershipChecked(e.target.checked)} className="mt-1 w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-950 cursor-pointer" required />
          <label htmlFor="own" className="text-xs text-slate-400 leading-relaxed cursor-pointer">
            I confirm I own this video or have explicit permission to use, edit, and publish it, and agree to YouTube&apos;s Terms of Service.
          </label>
        </div>

        <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold py-4 rounded-2xl transition-all shadow-xl shadow-indigo-600/30 hover:scale-[1.01]">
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
      hook: 'Watch till the end for the secret!',
      start: 10,
      end: 35,
      viralityScore: 88,
      reason: 'User created manual selection with high engagement potential',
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
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="bg-slate-900 border border-slate-800 hover:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold text-slate-300 transition shadow">
            ← Back to Projects
          </button>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">{project.title}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{project.clips.length} viral clips generated • Full video duration: {project.duration}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-2xl shadow-inner">
          <button onClick={() => setActiveSubTab('clips')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'clips' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white'}`}>AI Clips & Editor</button>
          <button onClick={() => setActiveSubTab('transcript')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'transcript' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white'}`}>Full Transcript</button>
        </div>
      </div>

      {activeSubTab === 'clips' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Clips List & Manual Creator */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-200 tracking-wide">Generated Clips ({project.clips.length})</h3>
              <button onClick={handleAddManualClip} className="flex items-center gap-1.5 text-xs bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 px-3.5 py-2 rounded-xl font-bold hover:bg-indigo-600/30 transition shadow">
                + Add Manual Clip
              </button>
            </div>

            <div className="space-y-3.5 max-h-[650px] overflow-y-auto pr-2">
              {project.clips.map(clip => (
                <div key={clip.id} onClick={() => setSelectedClip(clip)} className={`p-5 rounded-2xl border transition-all cursor-pointer bg-slate-900/90 ${selectedClip?.id === clip.id ? 'border-indigo-500 ring-2 ring-indigo-500/25 shadow-xl shadow-indigo-500/10 scale-[1.01]' : 'border-slate-800/80 hover:border-slate-700 hover:bg-slate-900'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 shadow-sm">
                      Score: {clip.viralityScore}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{clip.start}s - {clip.end}s</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-100 line-clamp-1">{clip.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-1 font-medium">&ldquo;{clip.hook}&rdquo;</p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>{clip.status}</span>
                    <span className="text-indigo-400 font-bold hover:underline">Configure &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clip Preview & Customizer Studio */}
          <div className="lg:col-span-2 space-y-6">
            {selectedClip ? (
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl backdrop-blur">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-xl text-white">{selectedClip.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">Virality Reason: <span className="text-indigo-300 font-medium">{selectedClip.reason}</span></p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => { selectedClip.status = 'Rendered'; selectedClip.progress = 100; handleUpdateClip(selectedClip); notify('Clip rendered via FFmpeg successfully!'); }} className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow">
                      <RefreshCw className="w-3.5 h-3.5" /> Re-Render
                    </button>
                    <a href="#" onClick={e => { e.preventDefault(); notify('Downloading high-res MP4 file...'); }} className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/30">
                      <Download className="w-3.5 h-3.5" /> Download MP4
                    </a>
                  </div>
                </div>

                {/* Mock Video Preview Player with burned-in caption style */}
                <div className="relative aspect-[9/16] max-w-xs mx-auto bg-slate-950 rounded-3xl overflow-hidden border border-slate-800/80 flex flex-col items-center justify-center p-6 text-center shadow-2xl ring-1 ring-white/10">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-indigo-950/20 to-slate-950"></div>
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-xl text-[11px] text-slate-200 font-mono border border-slate-700/60 shadow">
                    {selectedClip.aspectRatio} • {selectedClip.captionStyle} captions
                  </div>
                  <button onClick={() => setIsPlaying(!isPlaying)} className="w-16 h-16 rounded-2xl bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center shadow-2xl z-10 transition-all hover:scale-110 ring-2 ring-white/20">
                    {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-0.5" />}
                  </button>
                  <div className="absolute bottom-8 left-4 right-4 z-10">
                    <span className={`px-4 py-2 rounded-2xl font-black text-sm tracking-wide shadow-2xl block border ${selectedClip.captionStyle === 'neon' ? 'bg-black/90 text-yellow-300 border-yellow-400/50' : 'bg-white text-black border-slate-200'}`}>
                      &ldquo;{selectedClip.hook}&rdquo;
                    </span>
                  </div>
                </div>

                {/* Timeline & Handles */}
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                    <span>Timeline Trimmer (Start / End Seconds)</span>
                    <span className="font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">{selectedClip.start}s &mdash; {selectedClip.end}s</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-500 font-mono">0s</span>
                    <input type="range" min="0" max="120" value={selectedClip.start} onChange={e => handleUpdateClip({ ...selectedClip, start: Number(e.target.value) })} className="w-full accent-indigo-500 cursor-pointer" />
                    <span className="text-xs text-slate-500 font-mono">120s</span>
                  </div>
                </div>

                {/* Options per clip */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">Aspect Ratio</label>
                    <select value={selectedClip.aspectRatio} onChange={e => handleUpdateClip({ ...selectedClip, aspectRatio: e.target.value })} className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl px-4 py-3 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500">
                      <option value="9:16">9:16 (TikTok, Reels, YouTube Shorts)</option>
                      <option value="1:1">1:1 (Square - Instagram Feed)</option>
                      <option value="16:9">16:9 (Horizontal - YouTube Main)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">Auto-Captions Style</label>
                    <select value={selectedClip.captionStyle} onChange={e => handleUpdateClip({ ...selectedClip, captionStyle: e.target.value })} className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl px-4 py-3 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500">
                      <option value="neon">Neon Yellow Highlight (Hormozi style)</option>
                      <option value="classic">Classic White Box</option>
                      <option value="minimal">Minimal Clean</option>
                    </select>
                  </div>
                </div>

                {/* Direct YouTube Upload button */}
                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-slate-100">Publish Directly to YouTube</p>
                    <p className="text-xs text-slate-400 mt-0.5">Upload instantly as a Short with automated title and tags.</p>
                  </div>
                  <button onClick={() => setYoutubeModalClip(selectedClip)} className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold px-5 py-3 rounded-2xl transition-all shadow-lg shadow-red-600/30 hover:scale-105 shrink-0">
                    <Youtube className="w-4 h-4" /> Post to YouTube Now
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-32 bg-slate-900 border border-slate-800 rounded-3xl">
                <p className="text-sm text-slate-400 font-medium">Select a clip on the left to configure and preview.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-xl">
          <h3 className="font-extrabold text-lg text-white">Full Video Transcript with Timestamps</h3>
          <div className="space-y-3">
            {project.transcript.map((t, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-indigo-500/40 transition">
                <span className="text-xs font-mono font-bold bg-indigo-600/20 text-indigo-300 px-3 py-1.5 rounded-xl border border-indigo-500/30 shrink-0">{t.start}s - {t.end}s</span>
                <p className="text-sm text-slate-200 mt-0.5 font-medium leading-relaxed">{t.text}</p>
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
  const [desc, setDesc] = useState(clip.reason + '\n\nCreated with ClipFinder AI Virality Suite.');
  const [visibility, setVisibility] = useState('private');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!isYoutubeConnected) return alert('Please connect YouTube in settings.');
    setIsUploading(true);
    setUploadProgress(25);

    setTimeout(() => {
      setUploadProgress(75);
      setTimeout(() => {
        setUploadProgress(100);
        setIsUploading(false);
        notify('Successfully published clip to YouTube channel as Short!');
        onClose();
      }, 800);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-8 space-y-6 shadow-2xl ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
              <Youtube className="w-5 h-5 text-red-500" />
            </div>
            <h3 className="font-extrabold text-lg text-white">Publish to YouTube Studio</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isUploading ? (
          <div className="py-12 text-center space-y-5">
            <div className="w-14 h-14 rounded-full border-3 border-red-500 border-t-transparent animate-spin mx-auto shadow-lg shadow-red-500/20"></div>
            <p className="font-bold text-sm text-slate-200">Uploading clip to YouTube Shorts ({uploadProgress}%)...</p>
            <div className="w-full bg-slate-950 border border-slate-800 h-3 rounded-full overflow-hidden p-0.5">
              <div className="bg-red-600 h-full rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Video Title</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl px-4 py-3 text-xs font-semibold text-slate-100 focus:outline-none focus:border-indigo-500" required />
              <p className="text-[10px] text-slate-400 mt-1">#Shorts is automatically appended for vertical recommendation shelf.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Description & Tags</label>
              <textarea rows="3" value={desc} onChange={e => setDesc(e.target.value)} className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl px-4 py-3 text-xs font-semibold text-slate-100 focus:outline-none focus:border-indigo-500"></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Visibility</label>
              <select value={visibility} onChange={e => setVisibility(e.target.value)} className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl px-4 py-3 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500">
                <option value="private">Private (Recommended for unverified Google apps)</option>
                <option value="unlisted">Unlisted</option>
                <option value="public">Public</option>
              </select>
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white">Cancel</button>
              <button type="submit" className="bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold px-6 py-3 rounded-2xl shadow-lg shadow-red-600/30 transition-all hover:scale-105">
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
    <div className="max-w-2xl mx-auto space-y-8 bg-slate-900 border border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">YouTube Integration & Security</h2>
        <p className="text-slate-400 text-sm mt-1">Manage your Google OAuth credentials and channel permissions securely.</p>
      </div>

      <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {isYoutubeConnected && youtubeAccount ? (
          <div className="flex items-center gap-4">
            <img src={youtubeAccount.avatar} alt="Avatar" className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500 shadow-lg" />
            <div>
              <h3 className="font-extrabold text-base text-slate-100">{youtubeAccount.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">Subscribers: {youtubeAccount.subscribers} • Scopes: youtube.upload, youtube.readonly</p>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="font-extrabold text-base text-slate-100">Not Connected</h3>
            <p className="text-xs text-slate-400 mt-0.5">Connect your YouTube channel to publish clips directly.</p>
          </div>
        )}

        {isYoutubeConnected ? (
          <button onClick={onDisconnect} className="bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 border border-rose-500/30 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow">
            Disconnect YouTube
          </button>
        ) : (
          <button onClick={onConnect} className="bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-xl text-xs font-extrabold transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 hover:scale-105 shrink-0">
            <Youtube className="w-4 h-4" /> Connect Channel
          </button>
        )}
      </div>

      <div className="border-t border-slate-800 pt-6 space-y-4">
        <h3 className="font-extrabold text-sm text-slate-200">Security & Data Privacy</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          ClipFinder AI encrypts your OAuth refresh tokens using AES-256 encryption before storing them in the secure database. Source files and rendered clips are automatically purged after 7 days to preserve storage and user privacy.
        </p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);


import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Mic, MicOff, Terminal, Sparkles, MessageSquare, Power, Radio } from 'lucide-react';

export const LiveAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [history, setHistory] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  const toggleConnection = async () => {
    if (isActive) {
      cleanup();
      setIsActive(false);
      return;
    }

    setIsConnecting(true);
    try {
      // Initialize GoogleGenAI with the API key from environment variables directly.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } },
          },
          systemInstruction: 'You are an AI production assistant for Localize AI Pro. Help users with video localization, translation context, ffmpeg command generation, and workflow troubleshooting. Keep responses professional and concise.',
          inputAudioTranscription: {},
          outputAudioTranscription: {}
        },
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessorRef.current = scriptProcessor;
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              // Ensure data is sent only after the session promise resolves to avoid race conditions.
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
            setIsActive(true);
            setIsConnecting(false);
          },
          onmessage: async (msg: LiveServerMessage) => {
            if (msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data) {
              const base64 = msg.serverContent.modelTurn.parts[0].inlineData.data;
              playAudio(base64);
            }
            
            if (msg.serverContent?.outputTranscription) {
              const text = msg.serverContent.outputTranscription.text;
              if (typeof text === 'string') updateHistory('model', text);
            } else if (msg.serverContent?.inputTranscription) {
              const text = msg.serverContent.inputTranscription.text;
              if (typeof text === 'string') updateHistory('user', text);
            }

            if (msg.serverContent?.interrupted) {
              stopAllAudio();
            }
          },
          onerror: (e) => {
            console.error('Live Assistant Error:', e);
            cleanup();
          },
          onclose: () => {
            console.log('Live Assistant Closed');
            cleanup();
          }
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error('Failed to connect to Live API:', err);
      setIsConnecting(false);
    }
  };

  const updateHistory = (role: 'user' | 'model', text: string) => {
    if (!text) return;
    setHistory(prev => {
      const last = prev[prev.length - 1];
      if (last && last.role === role) {
        return [...prev.slice(0, -1), { role, text: last.text + text }];
      }
      return [...prev, { role, text }];
    });
  };

  // createBlob encodes audio data to raw PCM format as required by the Live API.
  const createBlob = (data: Float32Array) => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) int16[i] = data[i] * 32768;
    const bytes = new Uint8Array(int16.buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return { data: btoa(binary), mimeType: 'audio/pcm;rate=16000' };
  };

  // playAudio schedules playback of PCM audio chunks received from the model.
  const playAudio = async (base64: string) => {
    const ctx = audioContextRef.current;
    if (!ctx) return;
    
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    
    const dataInt16 = new Int16Array(bytes.buffer);
    const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;

    // Use a running timestamp to ensure gapless playback.
    nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.addEventListener('ended', () => sourcesRef.current.delete(source));
    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += buffer.duration;
    sourcesRef.current.add(source);
  };

  const stopAllAudio = () => {
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const cleanup = () => {
    if (sessionRef.current) sessionRef.current.close();
    if (scriptProcessorRef.current) scriptProcessorRef.current.disconnect();
    stopAllAudio();
    setIsActive(false);
    setIsConnecting(false);
  };

  useEffect(() => {
    return () => cleanup();
  }, []);

  return (
    <div className="max-w-5xl mx-auto h-full flex flex-col gap-8 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">AI Live Assistant</h2>
          <p className="text-slate-500 font-medium mt-1">Real-time voice consultation for media workflows</p>
        </div>
        <button 
          onClick={toggleConnection}
          disabled={isConnecting}
          className={`px-8 py-4 rounded-[24px] font-black text-sm uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl ${
            isActive 
              ? 'bg-rose-500 text-white shadow-rose-500/20 hover:bg-rose-600' 
              : 'bg-slate-900 text-white shadow-slate-900/20 hover:bg-slate-800'
          } disabled:opacity-50`}
        >
          {isConnecting ? (
             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : isActive ? (
            <Power size={20} />
          ) : (
            <Radio size={20} className="animate-pulse" />
          )}
          {isConnecting ? 'Establishing Link...' : isActive ? 'Terminate Session' : 'Initiate Live Link'}
        </button>
      </div>

      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-8">
        {/* Visualizer & Status */}
        <div className="w-full lg:w-[320px] bg-slate-900 rounded-[40px] p-8 flex flex-col items-center justify-center relative overflow-hidden shrink-0 shadow-2xl">
          <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-brand-500 to-blue-500 animate-gradient" />
          </div>
          
          <div className={`relative z-10 w-48 h-48 rounded-full flex items-center justify-center transition-all duration-700 ${isActive ? 'bg-white/5 border border-white/10 shadow-[0_0_50px_rgba(244,63,94,0.1)]' : 'bg-white/5'}`}>
             {isActive ? (
                <div className="flex items-end gap-1.5 h-12">
                   {[...Array(6)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-1.5 bg-rose-500 rounded-full animate-bounce" 
                        style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }} 
                      />
                   ))}
                </div>
             ) : (
                <MicOff size={48} className="text-slate-700" />
             )}
          </div>

          <div className="relative z-10 mt-8 text-center">
             <div className="flex items-center justify-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-slate-700'}`} />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{isActive ? 'Transmission Live' : 'Offline'}</span>
             </div>
             <p className="text-xs text-slate-500 font-bold px-4">
                {isActive ? 'Speak now to interact with Aoede. She can help with ffmpeg, localization, and workflow logic.' : 'Connect to enable voice interactions.'}
             </p>
          </div>
        </div>

        {/* Transcript Console */}
        <div className="flex-1 bg-white rounded-[40px] border border-slate-200 shadow-sm flex flex-col min-h-0">
          <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between shrink-0">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500">
                   <Terminal size={20} />
                </div>
                <div>
                   <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest leading-none">Session Transcript</h3>
                   <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Multimodal Stream</p>
                </div>
             </div>
             <div className="flex gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 cursor-pointer transition-colors">
                   <MessageSquare size={16} />
                </div>
             </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-thin">
            {history.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-300">
                  <Sparkles size={48} className="opacity-10" />
                  <p className="text-xs font-bold uppercase tracking-widest">Waiting for dialogue...</p>
               </div>
            ) : (
               history.map((msg, i) => (
                  <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-6 py-4 rounded-3xl text-sm font-medium ${
                      msg.role === 'user' 
                        ? 'bg-slate-100 text-slate-800 rounded-tr-none' 
                        : 'bg-rose-50 text-rose-900 rounded-tl-none border border-rose-100'
                    }`}>
                      <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-40">
                         {msg.role === 'user' ? 'Client' : 'Assistant Aoede'}
                      </p>
                      {msg.text}
                    </div>
                  </div>
               ))
            )}
          </div>

          <div className="p-8 border-t border-slate-100 bg-slate-50/50 rounded-b-[40px]">
             <div className="flex items-center gap-4 text-slate-400">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-[10px] font-black uppercase tracking-widest">End of Stream</span>
                <div className="flex-1 h-px bg-slate-200" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

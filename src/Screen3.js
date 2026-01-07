
import React from 'react';
import pompompurinAvatar from './assets/pompompurin_avatar.png';
import videoPreview1 from './assets/video_preview_1.png';
import imagePreview1 from './assets/image_preview_1.png';
import imagePreview2 from './assets/image_preview_2.png';
import videoPreview2 from './assets/video_preview_2.png';
import imagePreview3 from './assets/image_preview_3.png';

const Screen3 = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display relative bg-pompompurin-pattern-light bg-pompompurin-pattern-dark">
      <div className="min-h-screen w-full mx-auto max-w-md flex flex-col relative z-10 overflow-hidden">
        <header className="p-4 pb-2">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Deepfake 偵測</h1>
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex items-center justify-center">
              <img alt="Pompompurin character" className="w-full h-full object-cover" src={pompompurinAvatar} />
            </div>
          </div>
        </header>
        <main className="flex-grow flex flex-col p-4 pt-2 relative">
          <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">即時偵測紀錄</h2>
          <div className="grid grid-cols-2 gap-3 pb-24">
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0s' }}>
              <div className="relative w-full aspect-video bg-gradient-to-br from-red-600/70 to-red-800/70 flex items-center justify-center p-2">
                <span className="material-symbols-outlined text-white text-5xl opacity-80 animate-wiggle">graphic_eq</span>
                <div className="absolute inset-0 bg-red-500/10"></div>
                <div className="absolute bottom-1 right-1 text-white text-xs px-1 rounded bg-black/50">Audio</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-red-600 dark:text-red-400">32% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">voice_message.wav</p>
                <p className="text-xs text-red-500 dark:text-red-400 mt-1 font-semibold">(高風險)</p>
              </div>
              <span className="absolute top-2 right-2 text-red-500 dark:text-red-400 material-symbols-outlined text-xl">warning</span>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.05s' }}>
              <div className="relative w-full aspect-video bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center p-2">
                <img alt="Video preview" className="w-full h-full object-cover rounded-sm opacity-90" src={videoPreview1} />
                <span className="absolute material-symbols-outlined text-blue-700 dark:text-blue-300 text-3xl opacity-70">play_circle</span>
                <div className="absolute bottom-1 right-1 text-slate-800 dark:text-slate-100 text-xs px-1 rounded bg-white/50 dark:bg-black/50">Video</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-slate-800 dark:text-slate-100">95% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">interview_01.mp4</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2024/07/21</p>
              </div>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.1s' }}>
              <div className="relative w-full aspect-video bg-green-100 dark:bg-green-900/50 flex items-center justify-center p-2">
                <img alt="Image preview" className="w-full h-full object-cover rounded-sm opacity-90" src={imagePreview1} />
                <span className="absolute material-symbols-outlined text-green-700 dark:text-green-300 text-3xl opacity-70">image</span>
                <div className="absolute bottom-1 right-1 text-slate-800 dark:text-slate-100 text-xs px-1 rounded bg-white/50 dark:bg-black/50">Image</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-slate-800 dark:text-slate-100">88% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">profile_pic.jpg</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2024/07/20</p>
              </div>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.15s' }}>
              <div className="relative w-full aspect-video bg-gradient-to-br from-yellow-600/70 to-yellow-800/70 flex items-center justify-center p-2">
                <span className="material-symbols-outlined text-white text-5xl opacity-80">videocam</span>
                <div className="absolute inset-0 bg-yellow-500/10"></div>
                <div className="absolute bottom-1 right-1 text-white text-xs px-1 rounded bg-black/50">Video</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-yellow-600 dark:text-yellow-400">45% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">news_report.mp4</p>
                <p className="text-xs text-yellow-500 dark:text-yellow-400 mt-1 font-semibold">(中風險)</p>
              </div>
              <span className="absolute top-2 right-2 text-yellow-500 dark:text-yellow-400 material-symbols-outlined text-xl">warning</span>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.2s' }}>
              <div className="relative w-full aspect-video bg-green-100 dark:bg-green-900/50 flex items-center justify-center p-2">
                <img alt="Image preview" className="w-full h-full object-cover rounded-sm opacity-90" src={imagePreview2} />
                <span className="absolute material-symbols-outlined text-green-700 dark:text-green-300 text-3xl opacity-70">image</span>
                <div className="absolute bottom-1 right-1 text-slate-800 dark:text-slate-100 text-xs px-1 rounded bg-white/50 dark:bg-black/50">Image</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-slate-800 dark:text-slate-100">98% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">event_poster.jpg</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2024/07/18</p>
              </div>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.25s' }}>
              <div className="relative w-full aspect-video bg-gradient-to-br from-red-600/70 to-red-800/70 flex items-center justify-center p-2">
                <span className="material-symbols-outlined text-white text-5xl opacity-80 animate-wiggle">mic</span>
                <div className="absolute inset-0 bg-red-500/10"></div>
                <div className="absolute bottom-1 right-1 text-white text-xs px-1 rounded bg-black/50">Audio</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-red-600 dark:text-red-400">12% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">political_speech.mp3</p>
                <p className="text-xs text-red-500 dark:text-red-400 mt-1 font-semibold">(極高風險)</p>
              </div>
              <span className="absolute top-2 right-2 text-red-500 dark:text-red-400 material-symbols-outlined text-xl">warning</span>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.3s' }}>
              <div className="relative w-full aspect-video bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center p-2">
                <img alt="Video preview" className="w-full h-full object-cover rounded-sm opacity-90" src={videoPreview2} />
                <span className="absolute material-symbols-outlined text-blue-700 dark:text-blue-300 text-3xl opacity-70">play_circle</span>
                <div className="absolute bottom-1 right-1 text-slate-800 dark:text-slate-100 text-xs px-1 rounded bg-white/50 dark:bg-black/50">Video</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-slate-800 dark:text-slate-100">76% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">conference_call.mp4</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2024/07/17</p>
              </div>
            </div>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden animate-pop" style={{ animationDelay: '0.35s' }}>
              <div className="relative w-full aspect-video bg-green-100 dark:bg-green-900/50 flex items-center justify-center p-2">
                <img alt="Image preview" className="w-full h-full object-cover rounded-sm opacity-90" src={imagePreview3} />
                <span className="absolute material-symbols-outlined text-green-700 dark:text-green-300 text-3xl opacity-70">image</span>
                <div className="absolute bottom-1 right-1 text-slate-800 dark:text-slate-100 text-xs px-1 rounded bg-white/50 dark:bg-black/50">Image</div>
              </div>
              <div className="p-3">
                <p className="text-base font-bold text-slate-800 dark:text-slate-100">91% 真實</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 truncate">id_card.png</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">2024/07/16</p>
              </div>
            </div>
          </div>
          <button className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg transition-transform duration-200 ease-in-out hover:scale-110 active:scale-95 tap-highlight-transparent z-20">
            <span className="material-icons-outlined text-white dark:text-slate-800 text-3xl">upload_file</span>
          </button>
        </main>
        <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 z-10">
          <div className="flex justify-around max-w-md mx-auto">
            <a className="flex flex-col items-center justify-center p-3 w-full text-primary font-medium transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-icons-outlined">home</span>
              <span className="text-xs mt-1">主頁</span>
            </a>
            <a className="flex flex-col items-center justify-center p-3 w-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-icons-outlined">history</span>
              <span className="text-xs mt-1">紀錄</span>
            </a>
            <a className="flex flex-col items-center justify-center p-3 w-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-icons-outlined">info</span>
              <span className="text-xs mt-1">關於</span>
            </a>
            <a className="flex flex-col items-center justify-center p-3 w-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-icons-outlined">settings</span>
              <span className="text-xs mt-1">設定</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Screen3;

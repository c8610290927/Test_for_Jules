
import React from 'react';
import pompompurinAvatar from './assets/pompompurin_avatar.png';

const Screen1 = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display relative">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <svg className="absolute -right-24 -top-12 sm:-right-16" height="300" viewBox="0 0 200 200" width="300" xmlns="http://www.w3.org/2000/svg">
          <path d="M129.5 54C129.5 54 137.5 45.5 142.5 54C147.5 62.5 130 84 114.5 84C99 84 78 62 82.5 54C87 46 95.5 54 95.5 54M94 88C94 92.4183 90.4183 96 86 96C81.5817 96 78 92.4183 78 88C78 83.5817 81.5817 80 86 80C90.4183 80 94 83.5817 94 88ZM126 88C126 92.4183 122.418 96 118 96C113.582 96 110 92.4183 110 88C110 83.5817 113.582 80 118 80C122.418 80 126 83.5817 126 88ZM102 100C104.209 100 106 98.2091 106 96C106 93.7909 104.209 92 102 92C99.7909 92 98 93.7909 98 96C98 98.2091 99.7909 100 102 100Z" fill="none" stroke="#F8D44C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          <path d="M102 108C108.667 108 116 106.6 116 104M88 104C88 106.6 95.3333 108 102 108M102 108V110" stroke="#A46743" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          <path d="M60.5 130C60.5 107.909 78.4086 90 100.5 90C122.591 90 140.5 107.909 140.5 130C140.5 145.438 131.06 158.98 118 165.5C118 165.5 128.5 158.5 128.5 146C128.5 133.5 115 130 100.5 130C86 130 72.5 133.5 72.5 146C72.5 158.5 83 165.5 83 165.5C69.9402 158.98 60.5 145.438 60.5 130Z" fill="#F8D44C" opacity="0.4"></path>
        </svg>
        <svg className="absolute -bottom-24 -left-20 sm:-left-12" height="300" viewBox="0 0 200 200" width="300" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 102C100 102 108 93.5 113 102C118 110.5 100.5 132 85 132C69.5 132 48.5 110 53 102C57.5 94 66 102 66 102M64.5 136C64.5 140.418 60.9183 144 56.5 144C52.0817 144 48.5 140.418 48.5 136C48.5 131.582 52.0817 128 56.5 128C60.9183 128 64.5 131.582 64.5 136ZM96.5 136C96.5 140.418 92.9183 144 88.5 144C84.0817 144 80.5 140.418 80.5 136C80.5 131.582 84.0817 128 88.5 128C92.9183 128 96.5 131.582 96.5 136ZM72.5 148C74.7091 148 76.5 146.209 76.5 144C76.5 141.791 74.7091 140 72.5 140C70.2909 140 68.5 141.791 68.5 144C68.5 146.209 70.2909 148 72.5 148Z" fill="none" stroke="#A46743" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          <path d="M72.5 156C79.1667 156 86.5 154.6 86.5 152M58.5 152C58.5 154.6 65.8333 156 72.5 156M72.5 156V158" stroke="#A46743" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          <path d="M31 178C31 155.909 48.9086 138 71 138C93.0914 138 111 155.909 111 178C111 193.438 101.56 206.98 88.5 213.5C88.5 213.5 99 206.5 99 194C99 181.5 85.5 178 71 178C56.5 178 43 181.5 43 194C43 206.5 53.5 213.5 53.5 213.5C40.4402 206.98 31 193.438 31 178Z" fill="#F8D44C" opacity="0.4"></path>
        </svg>
      </div>
      <div className="min-h-screen w-full mx-auto max-w-md flex flex-col relative z-10">
        <header className="p-6 pb-2">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Deepfake 偵測</h1>
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <img alt="Pompompurin character" className="w-full h-full object-cover" src={pompompurinAvatar} />
            </div>
          </div>
        </header>
        <main className="flex-grow flex flex-col p-6 pt-4 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg">
            <div className="p-4 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                <img alt="Pompompurin character" className="w-full h-full object-cover" src={pompompurinAvatar} />
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100">系統消息</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">現在</p>
              </div>
            </div>
            <div className="bg-primary rounded-b-lg p-6 flex flex-col items-center text-center text-slate-800">
              <span className="material-symbols-outlined text-4xl mb-3 text-[#A46743]">cloud_upload</span>
              <h2 className="text-xl font-bold mb-2">上傳檔案以進行偵測</h2>
              <p className="text-sm text-slate-700 mb-6">支援影片、圖片或音訊檔案</p>
              <button className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform duration-200 ease-in-out hover:scale-105 active:scale-95 tap-highlight-transparent">
                選擇檔案
              </button>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="sr-only">偵測紀錄</h3>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
              <div className="p-4 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                  <img alt="Pompompurin character" className="w-full h-full object-cover" src={pompompurinAvatar} />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">Deepfake 偵測系統</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/21</p>
                </div>
              </div>
              <div className="relative w-full aspect-video bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                <span className="material-symbols-outlined text-7xl text-blue-500 dark:text-blue-400">videocam</span>
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white font-bold text-lg">
                  <p>interview_01.mp4</p>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center">
                <p className="font-medium text-slate-800 dark:text-slate-100">結果: 95% 真實</p>
                <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">chevron_right</span>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
              <div className="p-4 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                  <img alt="Pompompurin character" className="w-full h-full object-cover" src={pompompurinAvatar} />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">Deepfake 偵測系統</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/20</p>
                </div>
              </div>
              <div className="relative w-full aspect-square bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                <span className="material-symbols-outlined text-7xl text-green-500 dark:text-green-400">image</span>
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white font-bold text-lg">
                  <p>profile_pic.jpg</p>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center">
                <p className="font-medium text-slate-800 dark:text-slate-100">結果: 88% 真實</p>
                <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">chevron_right</span>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
              <div className="p-4 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                  <img alt="Pompompurin character" className="w-full h-full object-cover" src={pompompurinAvatar} />
                </div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">Deepfake 偵測系統</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/19</p>
                </div>
              </div>
              <div className="relative w-full aspect-video bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
                <div className="h-24 w-full flex items-end justify-between px-6">
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-50" style={{ height: '60%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '80%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-70" style={{ height: '40%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '90%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-60" style={{ height: '50%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '75%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-40" style={{ height: '30%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '85%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-50" style={{ height: '65%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '95%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-70" style={{ height: '45%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '70%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-50" style={{ height: '55%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '80%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-60" style={{ height: '35%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '90%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-40" style={{ height: '60%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '75%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-50" style={{ height: '40%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '85%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-70" style={{ height: '65%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '95%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-60" style={{ height: '50%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '70%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-40" style={{ height: '30%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '80%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-50" style={{ height: '60%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '90%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400 opacity-70" style={{ height: '45%' }}></div>
                  <div className="w-1 h-full bg-red-500 dark:bg-red-400" style={{ height: '75%' }}></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white font-bold text-lg">
                  <p>voice_message.wav</p>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center">
                <p className="font-medium text-red-500 dark:text-red-400">結果: 32% 真實 (高風險)</p>
                <span className="material-symbols-outlined text-slate-400 dark:text-slate-500">chevron_right</span>
              </div>
            </div>
          </div>
        </main>
        <nav className="sticky bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700">
          <div className="flex justify-around max-w-md mx-auto">
            <a className="flex flex-col items-center justify-center p-3 w-full text-primary font-medium transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-symbols-outlined">home</span>
              <span className="text-xs mt-1">主頁</span>
            </a>
            <a className="flex flex-col items-center justify-center p-3 w-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-symbols-outlined">history</span>
              <span className="text-xs mt-1">紀錄</span>
            </a>
            <a className="flex flex-col items-center justify-center p-3 w-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-symbols-outlined">info</span>
              <span className="text-xs mt-1">關於</span>
            </a>
            <a className="flex flex-col items-center justify-center p-3 w-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors duration-200 tap-highlight-transparent" href="#">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-xs mt-1">設定</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Screen1;


import React from 'react';
import pompompurinAvatar from './assets/pompompurin_avatar.png';
import pompompurinUpload from './assets/pompompurin_upload.png';

const Screen2 = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display relative overflow-hidden">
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
        <main className="flex-grow flex flex-col items-center justify-between p-6 pt-4">
          <div className="flex-grow flex flex-col items-center justify-center w-full">
            <div className="relative w-72 h-72 flex items-center justify-center mb-6 drop-zone" style={{ cursor: 'pointer' }}>
              <img alt="Pompompurin upload character" className="w-full h-full object-contain filter drop-shadow-lg" src={pompompurinUpload} />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="material-icons-outlined text-background-light text-6xl opacity-70 mb-2 pointer-events-none">cloud_upload</span>
                <p className="text-xl font-bold text-background-light opacity-80 pointer-events-none">上傳檔案以進行偵測</p>
                <p className="text-sm text-background-light opacity-60 pointer-events-none">支援影片、圖片或音訊檔案</p>
              </div>
              <button className="absolute bottom-8 bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-bold py-2 px-6 rounded-lg shadow-md transition-transform duration-200 ease-in-out hover:scale-105 active:scale-95 tap-highlight-transparent z-10">
                選擇檔案
              </button>
            </div>
          </div>
          <div className="w-full mt-4">
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">Pompompurin's Case Files</h3>
            <div className="flex overflow-x-auto pb-4 -mx-6 px-6 space-x-4 custom-scrollbar">
              <div className="flex-shrink-0 w-40 h-40 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-md border-2 border-green-300 dark:border-green-700">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-1">
                  <span className="text-5xl">😊</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 line-clamp-1">interview_01.mp4</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/21</p>
                <p className="text-xs text-green-600 dark:text-green-400 font-semibold">95% 真實</p>
              </div>
              <div className="flex-shrink-0 w-40 h-40 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-md border-2 border-blue-300 dark:border-blue-700">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-1">
                  <span className="text-5xl">🙂</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 line-clamp-1">profile_pic.jpg</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/20</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">88% 真實</p>
              </div>
              <div className="flex-shrink-0 w-40 h-40 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-md border-2 border-red-300 dark:border-red-700">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mb-1">
                  <span className="text-5xl">😟</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 line-clamp-1">voice_message.wav</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/19</p>
                <p className="text-xs text-red-600 dark:text-red-400 font-semibold">32% 真實</p>
              </div>
              <div className="flex-shrink-0 w-40 h-40 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-md border-2 border-yellow-300 dark:border-yellow-700">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center mb-1">
                  <span className="text-5xl">🤔</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 line-clamp-1">mystery_file.mp3</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/18</p>
                <p className="text-xs text-yellow-600 dark:text-yellow-400 font-semibold">55% 真實</p>
              </div>
              <div className="flex-shrink-0 w-40 h-40 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-md border-2 border-green-300 dark:border-green-700">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-1">
                  <span className="text-5xl">😊</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 line-clamp-1">holiday_vid.mp4</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2024/07/17</p>
                <p className="text-xs text-green-600 dark:text-green-400 font-semibold">99% 真實</p>
              </div>
            </div>
          </div>
        </main>
        <nav className="sticky bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700">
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

export default Screen2;

import { SignedIn, SignedOut, SignInButton, UserButton, useAuth, useUser} from "@clerk/clerk-react";
import { useState } from 'react';

function App() {
  const [textInput, setTextInput] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [engineResult, setEngineResult] = useState(null);
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const CHAR_LIMIT = isSignedIn ? 1500 : 500;
  const FILE_SIZE_LIMIT = isSignedIn ? 5 * 1024 * 1024 : 1 * 1024 * 1024;

  const handleSubmit = async () => {
    if (!textInput && !selectedFile) {
      alert("Please paste some text or upload a file first");
      return;
    }

    if (textInput) {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/check`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ text: textInput })
        });
        const data = await response.json();
        setEngineResult(data);
      } catch (error) {
        alert("Backend can't be reached right now!");
        console.error(error);  
      }
    } else if (selectedFile) {
      try {
        const formData = new FormData();
    
        formData.append("file", selectedFile);

        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/check-file`, {
          method: "POST",
          body: formData 
        });
    
        const data = await response.json();
        setEngineResult(data);

  } catch (error) {
    alert("Error uploading file!");
    console.error(error);
  }
}
  };

  return (
    <main className="min-h-screen w-full flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
      
      {/* Top Professional Navigation Bar */}
      <header className="w-full border-b border-gray-200 bg-white px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex flex-col">
            <h1 className="text-xl font-black tracking-wider uppercase text-slate-800 leading-none">
              Plagiarism Detection
            </h1>
            <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-1">
              ~SHNOOR INTERNATIONAL
            </span>
          </div>
        </div>
        
        {/* Clerk Auth Section */}
        <div className="flex items-center space-x-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded-lg transition-all text-sm tracking-wide uppercase shadow-md shadow-blue-600/20">
                Log In
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <div className="flex items-center space-x-3 bg-gray-50 pl-3 pr-2 py-1.5 rounded-full border border-gray-200">
              <span className="text-xs font-semibold text-slate-600">
                {user?.username ||user?.firstName || 'User'}
                </span>
              <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
            </div>
          </SignedIn>
        </div>
      </header>

      {/* Main Full-Screen Workspace (Notice max-w-7xl is gone!) */}
      <div className="flex-grow w-full px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left 2 Columns: The Core Tools */}
        <div className="lg:col-span-2 space-y-6 bg-white border border-gray-200 rounded-2xl p-6 lg:p-8 shadow-sm">
          
          {/* Option 1: Text Input Area */}
          <div>
            <div className="flex justify-between items-end mb-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">
                  Option 1
                </label>
                <h2 className="text-lg font-bold text-slate-800">Paste Code or Script</h2>
              </div>
              <span className={`text-sm font-mono font-bold ${textInput.length >= CHAR_LIMIT ? 'text-red-600' : 'text-gray-500'}`}>
                {textInput.length} <span className="text-gray-400">/</span> {CHAR_LIMIT}
              </span>
            </div>
            
            <textarea
              rows="8"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-6 text-slate-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-mono text-sm leading-relaxed shadow-inner resize-none"
              placeholder="Paste your script here to run deep structural checking..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              maxLength={CHAR_LIMIT}
            ></textarea>
          </div>

          {/* Clean Interactive Separator */}
          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-black tracking-widest uppercase">OR</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          {/* Option 2: File Upload */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">
              Option 2
            </label>
            <h2 className="text-lg font-bold text-slate-800 mb-3">Upload Document</h2>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-blue-50 hover:border-blue-400 transition-all group">
                <div className="flex flex-col items-center justify-center pt-4 pb-4 text-center px-4">
                  <svg className="w-8 h-8 mb-2 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                  <p className="text-sm text-slate-600 font-medium">Drop file here or <span className="text-blue-600">browse</span></p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedFile ? <span className="text-green-600 font-mono font-bold">{selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)</span> : "Supported formats: TXT, PDF, DOCX"}
                  </p>
                </div>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".txt,.pdf,.docx"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      if (file.size > FILE_SIZE_LIMIT) {
                        alert(`File is too large! The limit is ${isSignedIn ? '5MB' : '1MB'}.`);
                        e.target.value = null;
                        setSelectedFile(null);
                      } else {
                        setSelectedFile(file);
                      }
                    }
                  }} 
                />
              </label>
            </div>
          </div>

          {/* Action Trigger Button */}
          <button 
            onClick={handleSubmit}
            disabled={!textInput && !selectedFile}
            className={`w-full font-bold py-4 px-4 rounded-xl transition-all text-sm tracking-widest uppercase mt-6 shadow-md
              ${(!textInput && !selectedFile) 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' 
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 active:scale-[0.99]'}`}
          >
            Execute Plagiarism Scan
          </button>
        </div>

        {/* Right 1 Column: Context, System Information, & Results */}
        <div className="space-y-6">
          
          {/* Dynamic Guest Call to Action Notice */}
          {!isSignedIn && (
            <div className="w-full bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-sm relative overflow-hidden group">
              <h3 className="text-sm font-bold text-blue-800 uppercase tracking-wider mb-2">Extended Usage Notice</h3>
              <p className="text-xs text-blue-900/80 leading-relaxed">
                You are utilizing a guest terminal limited to <span className="text-blue-900 font-bold">500 characters</span>. If you want extended use, please log in to unlock up to 1,500 characters and advanced file metrics instantly.
              </p>
              <SignInButton mode="modal">
                <button className="mt-4 text-xs font-bold text-blue-700 hover:text-blue-600 flex items-center transition-colors">
                  Unlock Extended Access →
                </button>
              </SignInButton>
            </div>
          )}

          {/* Real-time Results Terminal Panel */}
          {engineResult ? (
            <div className="w-full bg-white border border-gray-200 rounded-2xl p-6 shadow-lg space-y-6 animate-fade-in">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="font-bold text-slate-800 text-md">Scan Results</h3>
                <span className="text-xs font-mono bg-blue-100 text-blue-700 px-2.5 py-1 rounded-md border border-blue-200">Analysis Finished</span>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center shadow-inner relative overflow-hidden">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Confidence Score</p>
                <p className={`text-5xl font-black ${engineResult.plagiarism_score > 50 ? 'text-red-600' : 'text-green-600'}`}>
                  {engineResult.plagiarism_score}%
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sequences Analyzed:</span>
                  <span className="font-mono font-bold text-slate-800">{engineResult.total_user_sequences}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Overlapping Targets:</span>
                  <span className="font-mono font-bold text-slate-800">{engineResult.total_matching_sequences}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full bg-gray-50 border border-gray-200 border-dashed rounded-2xl p-8 text-center text-gray-500">
              <p className="text-sm">Awaiting input submission to populate real-time analytic dashboard components.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}

export default App;
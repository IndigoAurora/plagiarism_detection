import { useState } from 'react';

function App() {
  const [textInput, setTextInput] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [engineResult, setEngineResult] = useState(null);

  const handleSubmit = async () => {
    if (!textInput && !selectedFile) {
      alert("Please paste some text or upload a file first");
      return;
    }

    if (textInput) {
      try {
        const response = await fetch("https://plagarism-gateway.onrender.com/api/check", {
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

        const response = await fetch("https://plagarism-gateway.onrender.com/api/check-file", {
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
    <main className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header Section */}
      <div className="max-w-3xl w-full text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl uppercase">
          Plagiarism Detection
        </h1>
        <p className="mt-3 text-lg text-slate-200">
          Hi, Akshay this side
        </p>
      </div>

      {/* Main Tools Container */}
      <div className="max-w-3xl w-full bg-slate-800 rounded-xl shadow-2xl border border-slate-700 p-8 space-y-8">
        
        {/* Option 1: Text Area */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">
            Option 1: Paste Code or Script
          </label>
          <textarea
            rows="6"
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
            placeholder="Paste your code or script here!"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          ></textarea>
        </div>

        {/* Visual Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-slate-600"></div>
          <span className="flex-shrink-0 mx-4 text-slate-300 text-sm font-bold uppercase">OR</span>
          <div className="flex-grow border-t border-slate-600"></div>
        </div>

        {/* Option 2: File Upload */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">
            Option 2: Upload Document
          </label>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-900 hover:bg-slate-700 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-3 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                <p className="mb-2 text-sm text-slate-200 font-semibold">Click to upload document</p>
                <p className="text-xs text-slate-300">
                  {selectedFile ? <span className="text-cyan-400 font-bold">{selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)}KB)</span> : "TXT, PDF, DOCX"}
                </p>
              </div>
              <input 
                type="file" 
                className="hidden" 
                onChange={(e) => setSelectedFile(e.target.files[0])} 
              />
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          onClick={handleSubmit}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-4 rounded-lg transition-colors shadow-lg text-lg tracking-wide uppercase mt-4"
        >
          Run Plagiarism Scan
        </button>
      </div>

      {/* Dynamic Results Dashboard */}
      {engineResult && (
        <div className="max-w-3xl w-full mt-8 bg-slate-800 rounded-xl shadow-2xl border-2 border-cyan-700 p-8 transform transition-all animate-fade-in-up">
          <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-700 pb-3">Engine Results</h2>
          
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-slate-200 text-lg">Total Sequences Checked: <span className="text-white font-mono font-bold ml-2">{engineResult.total_user_sequences}</span></p>
              <p className="text-slate-200 text-lg">Copied Sequences Found: <span className="text-white font-mono font-bold ml-2">{engineResult.total_matching_sequences}</span></p>
            </div>
            
            <div className="text-right bg-slate-900 p-6 rounded-lg border border-slate-700 shadow-inner">
              <p className="text-sm text-slate-200 mb-2 uppercase tracking-wider font-bold">Confidence Score</p>
              <p className={`text-6xl font-black ${engineResult.plagarism_score > 50 ? 'text-red-500' : 'text-emerald-400'}`}>
                {engineResult.plagarism_score}%
              </p>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

export default App;
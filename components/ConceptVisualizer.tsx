import React, { useState } from 'react';
import { generateConceptImage } from '../services/geminiService';
import { Image as ImageIcon, Sparkles, Loader2, Download } from 'lucide-react';

const ConceptVisualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const generatedImage = await generateConceptImage(prompt);
      if (generatedImage) {
        setImage(generatedImage);
      } else {
        setError("Failed to generate image. Please try again.");
      }
    } catch (e) {
      setError("An error occurred while communicating with the AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-800 rounded-xl overflow-hidden shadow-2xl border border-slate-700">
      <div className="p-4 bg-slate-900 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-safety-yellow" />
          Concept Visualizer
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Describe the mechanism configuration to visualize the prototype.
        </p>
      </div>

      <div className="flex-1 p-6 flex flex-col md:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex-1 flex items-center justify-center relative min-h-[300px]">
            {loading ? (
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-10 h-10 text-safety-yellow animate-spin" />
                <span className="text-slate-400 animate-pulse">Rendering Concept...</span>
              </div>
            ) : image ? (
              <img src={image} alt="Generated Concept" className="max-h-full max-w-full rounded shadow-lg object-contain" />
            ) : (
              <div className="text-center text-slate-500">
                <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No concept generated yet.</p>
                <p className="text-xs mt-2">Enter a prompt to visualize your Iris mechanism.</p>
              </div>
            )}
            
            {image && (
               <a href={image} download="iris-concept.png" className="absolute bottom-4 right-4 p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full transition-colors border border-slate-600">
                 <Download className="w-5 h-5" />
               </a>
            )}
          </div>
          
          {error && (
            <div className="p-3 bg-red-900/30 border border-red-500/50 text-red-200 text-sm rounded">
              {error}
            </div>
          )}
        </div>

        <div className="w-full md:w-80 flex flex-col gap-4">
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Prompt Description
            </label>
            <textarea
              className="w-full bg-slate-800 border border-slate-600 rounded p-3 text-white focus:ring-2 focus:ring-safety-yellow focus:border-transparent outline-none resize-none h-32 text-sm"
              placeholder="E.g., A stainless steel iris mechanism with 16 overlapping leaves wrapping a 2-meter steel coil in green vinyl..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
             <h3 className="text-sm font-medium text-slate-300 mb-2">Suggestions</h3>
             <div className="flex flex-wrap gap-2">
               {['Close-up of folding action', 'Exploded view of servo drive', 'Side profile with vinyl feed'].map(s => (
                 <button 
                  key={s}
                  onClick={() => setPrompt(s)}
                  className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 px-2 py-1 rounded transition-colors"
                 >
                   {s}
                 </button>
               ))}
             </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="w-full py-3 bg-gradient-to-r from-safety-yellow to-yellow-500 text-slate-900 font-bold rounded shadow-lg hover:shadow-yellow-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Generating...' : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Visualization
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConceptVisualizer;

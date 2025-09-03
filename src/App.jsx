import React, { useState, useRef, useEffect } from 'react';
import { Send, Download, Copy, Sparkles, Zap, Heart, Star, RefreshCw, Palette, Wand2 } from 'lucide-react';

export default function AIImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageHistory, setImageHistory] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const textareaRef = useRef(null);
  const [particles, setParticles] = useState([]);

  const API_URL = "https://akouao3130.execute-api.us-east-1.amazonaws.com/dev/image";

  // Create floating particles for background animation
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 0.5,
    }));
    setParticles(newParticles);
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('✨ Please enter a creative prompt to begin the magic!');
      return;
    }

    setLoading(true);
    setError('');
    setImageUrl('');
    setShowSuccess(false);

    try {
      const response = await fetch(`${API_URL}?prompt=${encodeURIComponent(prompt)}`);
      
      if (!response.ok) throw new Error('Failed to connect to AI service');
      
      const data = await response.json();
      
      if (data.image_url) {
        setImageUrl(data.image_url);
        setShowSuccess(true);
        
        // Add to history
        const newImage = {
          id: Date.now(),
          prompt,
          imageUrl: data.image_url,
          timestamp: new Date().toLocaleString()
        };
        setImageHistory(prev => [newImage, ...prev.slice(0, 7)]);
        
        // Auto-hide success message
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        throw new Error('No image was returned from the AI');
      }
    } catch (err) {
      setError(`🚨 Something went wrong: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrompt('');
    setImageUrl('');
    setError('');
    setShowSuccess(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  const copyPrompt = (text) => {
    navigator.clipboard.writeText(text);
  };

  const downloadImage = async () => {
    if (!imageUrl) return;
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-masterpiece-${Date.now()}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  const examplePrompts = [
    "A cyberpunk cityscape with neon lights reflecting in rain puddles",
    "Majestic phoenix rising from golden flames at sunset",
    "Enchanted forest with glowing mushrooms and fairy lights",
    "Futuristic space station orbiting a colorful nebula"
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-800">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white/10 animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: `${particle.id * 0.1}s`,
              animationDuration: `${2 + particle.speed}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Hero Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <Wand2 className="w-12 h-12 text-yellow-400 animate-bounce mr-4" />
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              DreamForge
            </h1>
            <div className="relative">
              <Palette className="w-12 h-12 text-cyan-400 animate-bounce ml-4" />
              <div className="absolute -top-2 -left-2">
                <Star className="w-6 h-6 text-yellow-400 animate-spin" />
              </div>
            </div>
          </div>
          <p className="text-2xl text-white/80 font-light mb-4">
            Transform imagination into reality with AI magic
          </p>
          <div className="flex items-center justify-center space-x-2 text-pink-300">
            <Heart className="w-5 h-5 animate-pulse" />
            <span>Powered by advanced AI technology</span>
            <Heart className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Success Toast */}
          {showSuccess && (
            <div className="fixed top-8 right-8 bg-green-500/20 backdrop-blur-lg border border-green-400/30 rounded-2xl p-4 text-green-300 font-semibold shadow-2xl animate-pulse z-50">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>✨ Masterpiece created successfully!</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Panel - Controls */}
            <div className="xl:col-span-1 space-y-6">
              {/* Input Section */}
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <Zap className="w-8 h-8 text-yellow-400 mr-3" />
                  <h2 className="text-3xl font-bold text-white">Create Magic</h2>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-white/80 text-lg font-medium mb-3">
                      Describe your vision
                    </label>
                    <textarea
                      ref={textareaRef}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="A mystical dragon soaring through aurora-filled skies..."
                      className="w-full h-32 bg-black/20 border-2 border-purple-500/30 rounded-2xl px-6 py-4 text-white placeholder-purple-300/50 resize-none focus:outline-none focus:ring-4 focus:ring-purple-500/30 focus:border-purple-400 transition-all duration-300 text-lg backdrop-blur-sm"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-500/10 backdrop-blur-sm border-2 border-red-500/30 rounded-2xl p-4 animate-pulse">
                      <p className="text-red-300 text-center font-medium">{error}</p>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <button
                      onClick={handleGenerate}
                      disabled={loading || !prompt.trim()}
                      className="flex-1 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-purple-700 hover:via-pink-700 hover:to-red-600 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl transform hover:scale-105 disabled:scale-100"
                    >
                      {loading ? (
                        <>
                          <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                          <span className="text-lg">Crafting Magic...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-6 h-6" />
                          <span className="text-lg">Generate</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleReset}
                      className="bg-white/10 hover:bg-white/20 border-2 border-white/20 hover:border-white/40 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center shadow-xl transform hover:scale-105"
                    >
                      <RefreshCw className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Prompts */}
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Star className="w-6 h-6 text-yellow-400 mr-2" />
                  Inspiration
                </h3>
                <div className="space-y-3">
                  {examplePrompts.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setPrompt(example)}
                      className="w-full text-left bg-white/5 hover:bg-white/10 rounded-xl p-3 text-purple-200 hover:text-white transition-all duration-200 text-sm border border-white/5 hover:border-white/20"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Center & Right Panel - Generated Image */}
            <div className="xl:col-span-2">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 h-fit">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-white flex items-center">
                    <Sparkles className="w-8 h-8 text-pink-400 mr-3 animate-pulse" />
                    Your Creation
                  </h2>
                  {imageUrl && (
                    <button
                      onClick={downloadImage}
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 flex items-center space-x-2 shadow-xl transform hover:scale-105"
                    >
                      <Download className="w-5 h-5" />
                      <span>Download</span>
                    </button>
                  )}
                </div>
                
                <div className="relative aspect-square bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-3 border-dashed border-white/20 rounded-3xl flex items-center justify-center overflow-hidden">
                  {loading ? (
                    <div className="text-center">
                      <div className="relative mb-8">
                        <div className="w-24 h-24 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin mx-auto"></div>
                        <div className="absolute inset-0 w-16 h-16 border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin m-auto" style={{animationDirection: 'reverse'}}></div>
                      </div>
                      <p className="text-2xl font-semibold text-white mb-2">Creating your masterpiece...</p>
                      <p className="text-purple-300">This may take a moment ✨</p>
                    </div>
                  ) : imageUrl ? (
                    <div className="relative group w-full h-full">
                      <img
                        src={imageUrl}
                        alt="AI Generated masterpiece"
                        className="w-full h-full object-contain rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded-2xl"></div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="relative mb-6">
                        <Palette className="w-24 h-24 text-purple-400/50 mx-auto animate-bounce" />
                        <Sparkles className="w-8 h-8 text-pink-400 absolute -top-2 -right-8 animate-pulse" />
                        <Star className="w-6 h-6 text-yellow-400 absolute -bottom-2 -left-6 animate-spin" />
                      </div>
                      <p className="text-2xl font-semibold text-white/80 mb-2">Ready for magic?</p>
                      <p className="text-purple-300">Your AI-generated masterpiece will appear here</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Image History */}
              {imageHistory.length > 0 && (
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <Star className="w-7 h-7 text-yellow-400 mr-3" />
                    Recent Creations
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {imageHistory.map((item) => (
                      <div key={item.id} className="group relative">
                        <div className="aspect-square bg-white/5 rounded-2xl overflow-hidden border-2 border-white/10 hover:border-purple-400/50 transition-all duration-300">
                          <img
                            src={item.imageUrl}
                            alt="Generated art"
                            className="w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform duration-500"
                            onClick={() => setImageUrl(item.imageUrl)}
                          />
                        </div>
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                          <div className="text-center p-4">
                            <button
                              onClick={() => copyPrompt(item.prompt)}
                              className="bg-purple-500/80 hover:bg-purple-600 text-white p-3 rounded-xl mb-3 transition-colors shadow-lg transform hover:scale-110"
                            >
                              <Copy className="w-5 h-5" />
                            </button>
                            <p className="text-white text-sm font-medium line-clamp-2">{item.prompt}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
/*
Amplify-LLM-Image-Frontend (React) - Single-file React component

This version hardcodes your API Gateway Invoke URL:
https://akouao3130.execute-api.us-east-1.amazonaws.com/dev/image

You can still move it to an environment variable later if desired.
*/

import React, { useState } from 'react';

export default function App() {
  const [prompt, setPrompt] = useState('A photorealistic portrait of a golden retriever astronaut');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = "https://akouao3130.execute-api.us-east-1.amazonaws.com/dev/image";

  async function submitPrompt(e) {
    e && e.preventDefault();
    setError('');
    setImageUrl('');
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }

    try {
      setLoading(true);
      // Use GET with querystring as requested. If prompt may be long, prefer POST on backend.
      const qs = new URLSearchParams({ prompt });
      const res = await fetch(`${API_URL}?${qs.toString()}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`API returned ${res.status}: ${text}`);
      }

      const data = await res.json();
      // Expecting { signedUrl: 'https://...' }
      if (data && data.signedUrl) {
        setImageUrl(data.signedUrl);
      } else if (data && data.url) {
        // permissive fallback
        setImageUrl(data.url);
      } else {
        throw new Error('Response did not include a signedUrl');
      }
    } catch (err) {
      console.error(err);
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-white p-6">
      <div className="max-w-3xl w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold">Image LLM Frontend</h1>
          <p className="text-sm text-slate-600">Enter a prompt, call your API Gateway, and display the image returned (signed S3 URL).</p>
        </header>

        <form onSubmit={submitPrompt} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Prompt</span>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="mt-2 block w-full rounded-md border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-300 p-3"
            />
          </label>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:brightness-110 disabled:opacity-60"
            >
              {loading ? 'Generating...' : 'Generate Image'}
            </button>
            <button
              type="button"
              onClick={() => { setPrompt(''); setImageUrl(''); setError(''); }}
              className="px-3 py-2 border rounded-lg text-sm"
            >
              Reset
            </button>
            <div className="ml-auto text-xs text-slate-500">Using API: <code className="bg-slate-100 px-2 py-1 rounded">{API_URL}</code></div>
          </div>

          {error && (
            <div className="text-red-600 text-sm">{error}</div>
          )}
        </form>

        <section className="mt-6">
          <h2 className="text-lg font-medium mb-2">Result</h2>
          <div className="min-h-[220px] flex items-center justify-center border border-dashed rounded-lg p-4">
            {loading ? (
              <div className="text-sm text-slate-500">Waiting for backend...</div>
            ) : imageUrl ? (
              <div className="space-y-2 text-center">
                <img src={imageUrl} alt="Generated" className="max-h-[560px] rounded-lg shadow-md mx-auto" />
                <div className="text-xs text-slate-600 break-words">Signed URL expires shortly — this preview uses the URL returned by Lambda.</div>
              </div>
            ) : (
              <div className="text-sm text-slate-400">No image yet. Submit a prompt to see the generated image here.</div>
            )}
          </div>
        </section>

        <footer className="mt-6 text-xs text-slate-500">
          <p>Notes: If prompts are long, switch to POST on the API. Ensure CORS is allowed between Amplify and API Gateway, and make sure Lambda generates signed URLs that allow GET access for the duration you expect.</p>
        </footer>
      </div>
    </div>
  );
}

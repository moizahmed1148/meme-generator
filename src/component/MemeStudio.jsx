import React, { useContext, useEffect, useState } from 'react';
import Axios from "axios";
import { MemeContext } from '../context/MemeContext';

export default function MemeStudio() {
  
    const [memes,setMemes] = useState([]);
    const [topCaption,setTopCaption] = useState("");
    const [bottomCaption,setBottomCaption] = useState("");
    const [selectedTemplate,setSelectedTemplate] = useState(memes[0]);
    const {memeVault,setMemeVault} = useContext(MemeContext);

    const ShuffleTemplate = () => {
        if (memes.length === 0) return;
        let data = Math.floor(Math.random() * memes.length)
        setSelectedTemplate(memes[data])
        console.log(selectedTemplate);   
    }

    const saveVault = () => {
        setMemeVault((prev) => [
          ...prev,
          {
          id:Date.now(),
          img: selectedTemplate.url,
          bottomCaption,
          topCaption
        }
        ])
        setTopCaption("")
        setBottomCaption("")
    }

    const FetchApi = async () => {
        try {
        const res = await Axios.get("https://api.imgflip.com/get_memes")
        let memesData = res.data.data.memes
        setMemes(memesData);
        console.log(res.data.data.memes);
        setSelectedTemplate(memesData[0])
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        FetchApi()
    },[])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-7 bg-slate-800/80 border border-slate-700/60 rounded-2xl p-5 shadow-2xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Canvas
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-700">
              1080 x 1080
            </span>
          </div>

          <div className="relative aspect-square w-full bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center border border-slate-700/50 group select-none">
            <img
              src={selectedTemplate?.url}
              alt="Meme Template"
              className="w-full h-full object-contain"
            />

            <p className="absolute top-4 left-4 right-4 text-center font-black text-2xl sm:text-4xl uppercase text-white tracking-wide drop-shadow-[0_3px_3px_rgba(0,0,0,0.9)] [text-shadow:_2px_2px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000]">
              {topCaption || "WHEN CODE WORKS ON FIRST TRY"}
            </p>

            <p className="absolute bottom-4 left-4 right-4 text-center font-black text-2xl sm:text-4xl uppercase text-white tracking-wide drop-shadow-[0_3px_3px_rgba(0,0,0,0.9)] [text-shadow:_2px_2px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000]">
              {bottomCaption || "SOMETHING IS WRONG"}
            </p>

            <button onClick={ShuffleTemplate} className="absolute bottom-3 right-3 bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-medium px-3.5 py-2 rounded-lg backdrop-blur border border-slate-700 shadow-xl transition flex items-center gap-2 active:scale-95">
              <span>🎲</span> Shuffle Template
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-800/80 border border-slate-700/60 rounded-2xl p-6 shadow-2xl space-y-6">
          <h2 className="text-xl font-bold text-white border-b border-slate-700/60 pb-3">
            Editor Controls
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Top Caption
              </label>
              <input
                type="text"
                placeholder="WHEN CODE WORKS ON FIRST TRY"
                value={topCaption}
                onChange={(e) => setTopCaption(e.target.value) }
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Bottom Caption
              </label>
              <input
                type="text"
                placeholder="SOMETHING IS WRONG"
                onChange={(e) => setBottomCaption(e.target.value) }
                value={bottomCaption}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <button onClick={saveVault} className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2 group">
              <span>💾</span> Save to Vault
            </button>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/80 border border-slate-700/60 rounded-2xl p-5 shadow-xl space-y-3">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Choose Template
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-slate-700">
          {memes.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedTemplate(img)}
              className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition transform hover:scale-105 ${
                img.id === selectedTemplate.id ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-slate-700 hover:border-slate-500'
              }`}
            >
              <img src={img.url} alt="template" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
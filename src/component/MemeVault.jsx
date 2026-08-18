import React, { useContext, useEffect, useState } from 'react';
import { MemeContext } from '../context/MemeContext';

export default function MemeVault() {
  const {memeVault,setMemeVault}  = useContext(MemeContext)
  const [deleteItem,setDeleteItem] = useState(null)
  console.log(memeVault);
  
  const deletememe = () => {
      let check =  memeVault.filter(item => item.id !== deleteItem.id )
      setMemeVault(check)      
  }

  useEffect(() => {
    if(!deleteItem) return
    deletememe()
  },[deleteItem])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Vault Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Your Saved Vault</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Manage and export your created meme collection.
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-300 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg">
          {memeVault.length} Saved
        </span>
      </div>

      {/* Grid of Saved Memes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {memeVault?.map((item) => (
          <div
            key={item?.id}
            className="group relative bg-slate-800/90 border border-slate-700/60 rounded-2xl overflow-hidden shadow-xl hover:border-slate-600 transition"
          >
            {/* Card Image Canvas */}
            <div className="relative aspect-square bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                src={item?.img}
                alt="Saved Meme"
                className="w-full h-full object-contain"
              />
              <p className="absolute top-3 left-3 right-3 text-center font-black text-lg uppercase text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)] [text-shadow:_1px_1px_0_#000,_-1px_-1px_0_#000]">
                {item?.topCaption}
              </p>
              <p className="absolute bottom-3 left-3 right-3 text-center font-black text-lg uppercase text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)] [text-shadow:_1px_1px_0_#000,_-1px_-1px_0_#000]">
                {item?.bottomCaption}
              </p>

              {/* Hover Delete Action Overlay */}
              <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-xs">
                <button
                  title="Delete Meme"
                  onClick={() => setDeleteItem(item)}
                  className="bg-red-600 hover:bg-red-500 text-white p-3 rounded-full shadow-lg transform hover:scale-110 transition"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))        }
      </div>

      {/* Empty State UI (hidden when memes exist) */}
      {memeVault.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-slate-800/40 border-2 border-dashed border-slate-700 rounded-2xl space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-3xl">
            📦
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">Your vault is empty</h3>
            <p className="text-slate-400 text-sm max-w-sm">
              Head over to the Studio tab and save your favorite meme creations!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
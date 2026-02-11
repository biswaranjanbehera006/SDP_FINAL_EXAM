import React from "react";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      
      <div className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-3xl p-12 text-center border border-white/30">
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 animate-pulse">
          Hello Guys 👋
        </h1>

        <p className="text-2xl md:text-3xl text-white font-semibold">
          This is Our Final SDP Project 🚀
        </p>

        <div className="mt-8">
          <button className="px-8 py-3 bg-white text-purple-700 font-bold rounded-full shadow-lg hover:scale-110 hover:bg-purple-100 transition duration-300">
            Welcome guys
          </button>
        </div>

      </div>

    </div>
  );
}

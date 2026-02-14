import { useState } from 'react'
import './App.css'

function App() {
  // 1. Initialize with an empty string to avoid "undefined" errors
  const [text, setText]=useState("")

  // 2. Added 'async' keyword so you can use 'await'
  const submithandle = async (e) => {
    e.preventDefault()

    // Basic validation
    if (!text) {
      alert("Please type something first!")
      return
    }

    try {
      const response = await fetch("http://localhost:8000/api/text-to-audio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: text }),
      });

      const data = await response.json();

      if (data.audio_url) {
        // 3. Create an audio object and play it
        const audio = new Audio(data.audio_url);
        audio.play().catch(error => console.error("Playback error:", error));
      } else {
        console.error("Backend error:", data.message);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  }

  return (
    <>
      <div className="">
        <div className="items-center justify-center">
          <div>
            <p className='text-2xl text-center pt-10 font-bold'>
              WELCOME TO TEXT__TO___SPEAK (AI)
            </p>
          </div>
          <div>
            <img src='/ai.png' className='items-center justify-center px-50 pt-5 w-full' alt="AI logo"/>
          </div>
          <div className="px-10 pt-5">
            {/* 4. Use onSubmit instead of onClick for forms */}
            <form onSubmit={submithandle} className='text-center '> 
                
              <input 
                className='border border-r-0 py-2 px-3 rounded shadow' 
                type='text' 
                onChange={e => setText(e.target.value)} 
                value={text} 
                placeholder='type something...'
              />
              {/* 5. Ensure button has type="submit" */}
              <button type="submit" className='bg-blue-600 px-5 py-2 text-white rounded shadow'>
                send
              </button>
             
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
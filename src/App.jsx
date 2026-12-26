import { useState } from 'react'
import './App.css'

const checks = [
  ['Build', 'Reproduce the build from a clean checkout.'],
  ['Tests', 'Run automated tests and check the main user flow.'],
  ['Privacy', 'Review tracked files and history for secrets and personal data.'],
  ['Rights', 'Verify the licenses for code, datasets and assets.'],
  ['Documentation', 'Test the README instructions and list limitations.'],
]
const key = 'release-checklist.v1'
function load(){
  try {
    const value = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(value)) return checks.map((_,i)=>value[i]===true)
  } catch { return checks.map(()=>false) }
  return checks.map(()=>false)
}

export default function App(){
  const [done,setDone] = useState(load)
  const [error,setError] = useState(false)
  const [backup,setBackup] = useState(null)
  const count = done.filter(Boolean).length
  function save(next){
    setDone(next)
    try {
      localStorage.setItem(key,JSON.stringify(next))
      setError(false)
    } catch { setError(true) }
  }
  return <main>
    <header><small>DEVELOPER TOOLS / 01</small><h1>Release checklist</h1>
      <p>Review one project at a time. Mark each step after checking it yourself.</p>
      <strong role="status">{count} of {checks.length} complete</strong>
      <progress aria-label="Review progress" max={checks.length} value={count}/>
    </header>
    {checks.map(([title,detail],i)=><label key={title}>
      <input type="checkbox" checked={done[i]} onChange={()=>{
        setBackup(null)
        save(done.map((v,j)=>i===j ? !v : v))
      }}/>
      <span><b>{title}</b>{detail}</span>
    </label>)}
    <details>
      <summary>Export review notes</summary>
      <p>Copy this Markdown into your project notes. No files are uploaded.</p>
      <textarea aria-label="Markdown checklist" readOnly rows={10} style={{width:'100%',boxSizing:'border-box'}}
        onFocus={event=>event.target.select()}
        value={checks.map(([title],i)=>'- ['+(done[i]?'x':' ')+'] '+title).join('\n')} />
    </details>
    <footer>
      {backup ? <button onClick={()=>{save(backup); setBackup(null)}}>Undo reset</button>
        : <button disabled={!count} onClick={()=>{setBackup(done);save(checks.map(()=>false))}}>Reset checklist</button>}
      <span>{error ? 'Storage unavailable. Changes last this session only.' : 'Progress stays in this browser.'}</span>
    </footer>
  </main>
}

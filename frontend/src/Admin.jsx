import {useEffect,useState} from 'react'
const S=['pending','confirmed','completed','cancelled']
export default function Admin(){
  const [tk,setTk]=useState(localStorage.getItem('tk')||''),[u,setU]=useState(''),[p,setP]=useState(''),[rows,setRows]=useState([]),[err,setErr]=useState('')
  const H={'Content-Type':'application/json',Authorization:'Bearer '+tk}
  const load=async()=>{const r=await fetch('/api/appointments',{headers:H});if(r.status===401){out();return}setRows(await r.json())}
  const out=()=>{localStorage.removeItem('tk');setTk('')}
  useEffect(()=>{if(tk)load()},[tk])
  const login=async e=>{e.preventDefault();setErr('')
    const res = await fetch("http://127.0.0.1:8000/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email: u,
    password: p
  })
});
    if(!r.ok){setErr('Wrong username or password');return}const {token}=await r.json();localStorage.setItem('tk',token);setTk(token)}
  const upd=async(id,status)=>{await fetch('/api/appointments/'+id,{method:'PATCH',headers:H,body:JSON.stringify({status})});load()}
  if(!tk)return(<div className="grid min-h-screen place-items-center p-6"><form onSubmit={login} className="w-full max-w-sm space-y-3 rounded-3xl bg-white p-8 shadow-xl">
    <h1 className="font-serif text-2xl text-leaf-500">Admin Login</h1>
    <input className="w-full rounded-xl border p-3" placeholder="Username" value={u} onChange={e=>setU(e.target.value)}/>
    <input className="w-full rounded-xl border p-3" type="password" placeholder="Password" value={p} onChange={e=>setP(e.target.value)}/>
    {err&&<p className="text-sm text-red-600">{err}</p>}
    <button className="w-full rounded-full bg-leaf-500 py-3 font-semibold text-white">Login</button></form></div>)
  return(<div className="mx-auto max-w-5xl p-6"><div className="mb-6 flex items-center justify-between"><h1 className="font-serif text-3xl text-leaf-500">Appointments</h1>
    <div className="flex gap-2"><a href="#/" className="rounded-full border px-4 py-2 text-sm">Website</a><button onClick={out} className="rounded-full bg-leaf-500 px-4 py-2 text-sm text-white">Logout</button></div></div>
    <div className="grid gap-3">{rows.map(r=><div key={r.id} className="grid gap-2 rounded-2xl bg-white p-5 shadow sm:grid-cols-[1fr_auto] sm:items-center">
      <div><b>{r.name}</b> · <a className="text-leaf-500" href={'tel:'+r.phone}>{r.phone}</a><div className="text-sm text-leaf-700">{r.treatment} · {r.preferred_date||'any date'}{r.email&&' · '+r.email}</div>
      {r.message&&<div className="mt-1 text-sm opacity-70">{r.message}</div>}</div>
      <select value={r.status} onChange={e=>upd(r.id,e.target.value)} className="rounded-xl border px-3 py-2 text-sm">{S.map(s=><option key={s}>{s}</option>)}</select></div>)}
      {!rows.length&&<p className="opacity-60">No appointments yet.</p>}</div></div>)
}

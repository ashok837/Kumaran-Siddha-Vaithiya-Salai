import {useState} from 'react'
import {ui,treatments,extra} from './content'
const WHATSAPP_NUMBER='917339499230'
export default function Booking({lang}){
  const [d,setD]=useState({name:'',phone:'',email:'',treatment:'',preferred_date:'',message:''}),[st,setSt]=useState('')
  const f=ui.f,set=k=>e=>setD({...d,[k]:e.target.value})
  const submit=async e=>{e.preventDefault();setSt('...')
    const treatment=[...treatments,...extra].find(x=>x.t.en===d.treatment)
    const details=[
      'Appointment request',
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Treatment: ${treatment?.t[lang]||d.treatment}`,
      d.preferred_date&&`Preferred date: ${d.preferred_date}`,
      d.email&&`Email: ${d.email}`,
      d.message&&`Message: ${d.message}`
    ].filter(Boolean).join('\n')
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`,'_blank','noopener,noreferrer')
    const body={...d,email:d.email||null,preferred_date:d.preferred_date||null}
    try{const r=await fetch('/api/appointments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      if(!r.ok)throw 0;setSt('ok');setD({name:'',phone:'',email:'',treatment:'',preferred_date:'',message:''})}catch{setSt('err')}}
  const inp='w-full rounded-xl px-4 py-3 text-leaf-900 bg-white/95 outline-none focus:ring-2 focus:ring-gold'
  return(<form onSubmit={submit} className="mx-auto mt-8 grid max-w-xl gap-3 text-left">
    <input required className={inp} placeholder={f.name[lang]} value={d.name} onChange={set('name')}/>
    <input required className={inp} placeholder={f.phone[lang]} value={d.phone} onChange={set('phone')} inputMode="tel"/>
    <input type="email" className={inp} placeholder={f.email[lang]} value={d.email} onChange={set('email')}/>
    <div className="grid gap-3 sm:grid-cols-2">
      <select required className={inp} value={d.treatment} onChange={set('treatment')}><option value="">{f.treat[lang]}</option>
        {[...treatments,...extra].map(x=><option key={x.t.en} value={x.t.en}>{x.t[lang]}</option>)}</select>
      <input type="date" className={inp} value={d.preferred_date} onChange={set('preferred_date')} aria-label={f.date[lang]}/></div>
    <textarea rows="3" className={inp} placeholder={f.msg[lang]} value={d.message} onChange={set('message')}/>
    <button disabled={st==='...'} className="rounded-full bg-gold py-3 font-semibold text-leaf-900 shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60">{f.send[lang]}</button>
    {st==='ok'&&<p className="text-center font-medium text-yellow-200">{f.ok[lang]}</p>}
    {st==='err'&&<p className="text-center font-medium text-red-200">{f.err[lang]}</p>}</form>)
}

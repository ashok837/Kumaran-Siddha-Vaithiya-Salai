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
  const inp='w-full rounded-xl border border-[#dce5d9] bg-[#fbfcfa] px-4 py-3.5 text-leaf-900 outline-none transition placeholder:text-leaf-900/40 focus:border-leaf-500 focus:bg-white focus:ring-4 focus:ring-leaf-500/10'
  const label='mb-1.5 block text-sm font-semibold text-leaf-900/80'
  return(<form onSubmit={submit} className="grid gap-5 text-left">
    <div className="grid gap-5 sm:grid-cols-2">
      <label><span className={label}>Name</span><input required autoComplete="name" className={inp} placeholder={f.name[lang]} value={d.name} onChange={set('name')}/></label>
      <label><span className={label}>Phone number</span><input required autoComplete="tel" className={inp} placeholder={f.phone[lang]} value={d.phone} onChange={set('phone')} inputMode="tel"/></label>
    </div>
    <label><span className={label}>Email address (optional)</span><input type="email" autoComplete="email" className={inp} placeholder={f.email[lang]} value={d.email} onChange={set('email')}/></label>
    <div className="grid gap-5 sm:grid-cols-2">
      <label><span className={label}>Treatment</span><select required className={inp} value={d.treatment} onChange={set('treatment')}><option value="">{f.treat[lang]}</option>
        {[...treatments,...extra].map(x=><option key={x.t.en} value={x.t.en}>{x.t[lang]}</option>)}</select>
      </label>
      <label><span className={label}>Preferred date</span><input type="date" className={inp} value={d.preferred_date} onChange={set('preferred_date')}/></label></div>
    <label><span className={label}>How can we help? (optional)</span><textarea rows="4" className={`${inp} resize-y`} placeholder={f.msg[lang]} value={d.message} onChange={set('message')}/></label>
    <button disabled={st==='...'} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 font-bold text-leaf-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-500 disabled:opacity-60">{f.send[lang]} <span aria-hidden="true">→</span></button>
    {st==='ok'&&<p className="text-center font-medium text-leaf-500">{f.ok[lang]}</p>}
    {st==='err'&&<p className="text-center font-medium text-red-700">{f.err[lang]}</p>}</form>)
}

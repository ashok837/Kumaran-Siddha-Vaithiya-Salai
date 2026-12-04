import {useEffect,useRef} from 'react'
import * as THREE from 'three'
// Floating 3D herbal leaves + glowing particles
export default function Hero3D(){
  const ref=useRef()
  useEffect(()=>{
    const el=ref.current,W=()=>el.clientWidth,H=()=>el.clientHeight
    const r=new THREE.WebGLRenderer({alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(W(),H());el.appendChild(r.domElement)
    const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(50,W()/H(),.1,100);c.position.z=9
    s.add(new THREE.AmbientLight(0xffffff,.8));const dl=new THREE.DirectionalLight(0xfff2c0,1.4);dl.position.set(3,5,6);s.add(dl)
    const sh=new THREE.Shape();sh.moveTo(0,-1);sh.bezierCurveTo(1.1,-.3,.9,.9,0,1.6);sh.bezierCurveTo(-.9,.9,-1.1,-.3,0,-1)
    const geo=new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelSize:.04,bevelThickness:.03})
    const cols=[0x2c6e3f,0x4d8a3c,0x1f5a31,0x6aa84f],leaves=[]
    for(let i=0;i<14;i++){const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:cols[i%4],roughness:.5}))
      m.position.set((Math.random()-.5)*14,(Math.random()-.5)*8,(Math.random()-.5)*5-1);m.scale.setScalar(.5+Math.random()*.7)
      m.userData={sp:.2+Math.random()*.5,ph:Math.random()*6};leaves.push(m);s.add(m)}
    const pg=new THREE.BufferGeometry(),n=140,pos=new Float32Array(n*3).map(()=>(Math.random()-.5)*16)
    pg.setAttribute('position',new THREE.BufferAttribute(pos,3))
    const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xe8b44f,size:.07,transparent:true,opacity:.8}));s.add(pts)
    let mx=0;const mv=e=>{mx=(e.clientX/innerWidth-.5)*2};addEventListener('pointermove',mv)
    const rs=()=>{r.setSize(W(),H());c.aspect=W()/H();c.updateProjectionMatrix()};addEventListener('resize',rs)
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let id,t=0
    const loop=()=>{t+=.01;leaves.forEach(l=>{const d=l.userData;l.rotation.y=t*d.sp*2;l.rotation.z=Math.sin(t*d.sp+d.ph)*.6;l.position.y+=Math.sin(t+d.ph)*.003})
      pts.rotation.y=t*.05;c.position.x+=(mx*1.2-c.position.x)*.03;c.lookAt(0,0,0);r.render(s,c);if(!still)id=requestAnimationFrame(loop)}
    loop()
    return()=>{cancelAnimationFrame(id);removeEventListener('resize',rs);removeEventListener('pointermove',mv);r.dispose();el.removeChild(r.domElement)}
  },[])
  return <div ref={ref} className="absolute inset-0" aria-hidden="true"/>
}

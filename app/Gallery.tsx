"use client";
import {useState,useRef} from "react";
import {Play,X} from "lucide-react";
import {projects, type Project} from "./portfolio";

const categories = [...new Set(projects.map(item=>item.category))];

function Clip({item,open}:{item:Project;open:()=>void}){
  const preview=useRef<HTMLVideoElement>(null);
  return <button className="clip text-left" data-tone={categories.indexOf(item.category)%4} onClick={()=>{preview.current?.pause();open()}}
    onPointerEnter={e=>{
      if(e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
      const video=preview.current!;
      if(!video.src)video.src=item.video;
      video.play().catch(()=>{});
    }}
    onPointerLeave={()=>preview.current?.pause()}>
    <div className="poster">
      <img loading="lazy" src={item.thumbnail} alt=""/>
      <video ref={preview} muted playsInline loop preload="none" onPlaying={e=>e.currentTarget.classList.add("visiblePreview")} onPause={e=>e.currentTarget.classList.remove("visiblePreview")}/>
      <span><Play fill="currentColor" size={18}/></span>
    </div>
    <h3>{item.title}</h3><small>{item.brand}</small><span className="label">{item.category}</span>
  </button>
}

export default function Gallery(){
  const [filter,setFilter]=useState("All");
  const [active,setActive]=useState<Project>();
  const dialog=useRef<HTMLDialogElement>(null);
  return <section id="work">
    <h2>Selected <em>work.</em></h2>
    <div className="filters flex flex-wrap">{["All",...categories].map(category=>
      <button key={category} aria-pressed={category===filter} onClick={()=>setFilter(category)}>{category}</button>)}</div>
    <div className="board grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8">
      {projects.filter(item=>filter==="All"||item.category===filter).map(item=>
        <Clip key={item.video} item={item} open={()=>{setActive(item);dialog.current?.showModal()}}/>)}
    </div>
    <dialog ref={dialog} aria-label="Project viewer" onClose={()=>setActive(undefined)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <button className="close" aria-label="Close video" onClick={()=>dialog.current?.close()}><X/></button>
      {active&&<article><video key={active.video} src={active.video} controls autoPlay playsInline poster={active.thumbnail} aria-label={active.title}/>
        <div><h3>{active.title}</h3>{active.brand} · {active.category}<p>{active.description}</p></div>
      </article>}
    </dialog>
  </section>
}

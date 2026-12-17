"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Menu, X, Pause, Play } from "lucide-react";
import { profile as p } from "./portfolio";
import Gallery from "./Gallery";

const nav = ["Home","Work","About","Contact"];
function Flower(){
  return <svg aria-hidden="true" className="flower" viewBox="0 0 100 100">
    {Array.from({length:8},(_,i)=><ellipse key={i} cx="50" cy="27" rx="13" ry="24" transform={`rotate(${45*i} 50 50)`}/>)}
    <circle cx="50" cy="50" r="15" fill="var(--yellow)"/>
  </svg>
}

function Sparks(){
  return <svg className="sparks" aria-hidden="true" viewBox="0 0 96 90" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
    <path fill="var(--yellow)" d="M37 4Q39 40 69 44Q39 47 34 84Q32 48 4 45Q32 40 37 4Z"/>
    <path fill="var(--pink)" d="M77 2Q77 19 92 21Q78 23 76 39Q74 23 62 21Q75 18 77 2Z"/>
  </svg>
}

function Cutout(){
  // The traced edge only fits the original photograph.
  if(p.portrait!=="/portrait.webp")return <div className="print"><img src={p.portrait} alt={p.name}/></div>;
  return <div className="print" role="img" aria-label={p.name}>
    <svg viewBox="-60 8 524 524" aria-hidden="true">
      <defs>
        <path id="silhouette" d="M0 359Q43 281 87 275Q145 254 139 170Q134 82 179 66Q212 31 284 45Q347 70 331 163Q363 195 363 255L400 307V457L362 443L323 532H0Z"/>
        <clipPath id="trim"><use href="#silhouette"/></clipPath>
      </defs>
      <use href="#silhouette" stroke="#fffdf7" strokeWidth="13" strokeLinejoin="round"/>
      <image href={p.portrait} width="400" height="808" clipPath="url(#trim)"/>
    </svg>
  </div>
}

function Header(){
  const [open,setOpen]=useState(false);
  return <header className="flex items-center justify-between" onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
    <a className="logo" href="#home" aria-label={p.name} onClick={()=>setOpen(false)}>KD<Flower/></a>
    <nav className={open?"open":""}>{nav.map(item=><a key={item} href={"#"+item.toLowerCase()} onClick={()=>setOpen(false)}>{item}</a>)}</nav>
    <a className="talk" href={"mailto:"+p.email}>Let’s Talk <ArrowUpRight size={17}/></a>
    <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </header>
}

function Disc(){
  const reduced=useReducedMotion();
  const [spin,setSpin]=useState<boolean>();
  const playing=spin??!reduced;
  const disc=useRef<HTMLDivElement>(null);
  return <div className="deck">
    <div className="record" ref={disc} onPointerMove={e=>{
      if(reduced || e.pointerType==="touch")return;
      const r=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.transform='rotateX('+(0.5-(e.clientY-r.top)/r.height)*17+'deg) rotateY('+((e.clientX-r.left)/r.width-0.5)*17+'deg)';
    }} onPointerLeave={()=>{if(disc.current)disc.current.style.transform=""}}>
      <Cutout/>
      <svg aria-hidden="true" viewBox="0 0 500 500" style={{animationPlayState:playing?"running":"paused"}}>
        <defs><path id="rim" d="M250 250m-224 0a224 224 0 1 1 448 0a224 224 0 1 1 -448 0"/></defs>
        <text>{[p.name,"Content Creator",p.name,"Content Creator"].map((word,i)=><textPath href="#rim" key={i} startOffset={i*25+'%'}>✳　 {word.toUpperCase()}</textPath>)}</text>
      </svg>
      <div className="hub"><i/></div>
    </div>
    <Sparks/><Flower/>
    <div className="note" aria-hidden="true">hey, it’s me!
      <svg viewBox="0 0 95 57" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8C10 47 63 41 52 22S16 48 88 50M77 39L90 50L74 55"/></svg>
    </div>
    <button className="spin" onClick={()=>setSpin(!playing)} aria-label={playing?"Pause disc rotation":"Play disc rotation"}>
      {playing?<Pause size={14} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}
    </button>
  </div>
}

function Socials(){
  return <div className="flex gap-6">{p.links.map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={16}/></a>)}</div>
}

export default function Page(){
  const reduced=useReducedMotion();
  return <main id="home">
    <Header/>
    <section className="hero">
      <div>
        <div className="name">{p.name}</div>
        <Sparks/>
        <h1>{["I create","content that","connects."].map((line,i)=><motion.span key={line} initial={{opacity:0.1,y:15}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.55,delay:reduced?0:i*.09}}>{line}</motion.span>)}</h1>
        <div className="roles">{p.roles.map(role=><span key={role}>{role}</span>)}</div>
        <p>{p.intro}</p>
        <div className="actions"><a className="btn dark" href="#work">Explore My Work <ArrowDownRight/></a><a className="btn" href="#contact">Let’s Work Together <ArrowUpRight/></a></div>
      </div>
      <Disc/>
    </section>
    <Gallery/>
    <section id="about">
      <div className="aboutGrid">
        <figure><img src={p.about} alt={p.name} loading="lazy"/><figcaption>behind the scenes ♡</figcaption><Flower/></figure>
        <div><h2>A little about<br/>the <em>creative.</em></h2><p>{p.bio}</p></div>
      </div>
      <div className="stats">{p.stats.map(([value,label])=><div key={label}><strong>{value}</strong>{label}</div>)}</div>
    </section>
    <section id="contact">
      <Sparks/>
      <h2>Have an idea?<br/>Let’s create <em>something.</em></h2>
      <div className="actions"><a className="btn dark" href={"mailto:"+p.email}>Let’s Work Together <ArrowUpRight/></a><a href={"mailto:"+p.email}>{p.email}</a></div>
      <Socials/>
    </section>
    <footer className="flex flex-wrap items-center justify-between gap-5"><span>© {new Date().getFullYear()} {p.name}</span><span>Made with 💗 by Krishdeeves</span><Socials/></footer>
  </main>
}

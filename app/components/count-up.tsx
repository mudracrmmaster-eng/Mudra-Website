"use client";
import { useEffect, useRef, useState } from "react";
export default function CountUp({ target }: { target: number }) {
 const ref=useRef<HTMLSpanElement>(null); const [value,setValue]=useState(0);
 useEffect(()=>{ const node=ref.current; if(!node)return; let frame=0; let start=0; let observer:IntersectionObserver|undefined;
 const run=()=>{const tick=(time:number)=>{if(!start)start=time;const progress=Math.min((time-start)/1250,1);setValue(Math.round(target*(1-Math.pow(1-progress,3))));if(progress<1)frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);};
 if("IntersectionObserver" in window){observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){run();observer?.disconnect();}},{threshold:.5});observer.observe(node);}else run();
 return()=>{observer?.disconnect();cancelAnimationFrame(frame);};},[target]);
 return <span ref={ref}>{value}</span>;
}

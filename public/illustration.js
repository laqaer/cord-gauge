;(() => {
  'use strict'
  const cfg = {"id": "cord-gauge", "target": ".bench-intro .cord-run", "replace": true, "dynamic": true}
  if (!window.matchMedia || !window.ResizeObserver || !window.IntersectionObserver) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  if (navigator.connection?.saveData) return
  const {PI, cos, sin, abs, min, max, pow, exp, sqrt, floor} = Math
  const tau = 2*PI, fract = v => v-floor(v), hash = i => fract(sin(123.456*i+56.78)*13758.124)
  const sat = v => max(0,min(1,v)), smooth = v => (v=sat(v),v*v*(3-2*v))
  const mix = (a,b,f) => a+(b-a)*f
  function mount(el) {
    const host = cfg.inside ? el : el.parentElement
    if (!host || host.querySelector('[data-kinetic="'+cfg.id+'"]')) return
    const canvas = document.createElement('canvas')
    const c = canvas.getContext('2d')
    if (!c) return
    const {style} = canvas
    canvas.dataset.kinetic = cfg.id
    canvas.setAttribute('aria-hidden','true')
    if (getComputedStyle(host).position === 'static') host.style.position='relative'
    Object.assign(style,{position:'absolute',display:'block',pointerEvents:'none',margin:'0',maxWidth:'none',maxHeight:'none',zIndex:cfg.z||'1'})
    host.append(canvas)
    let w=0,h=0,mouseX=0,mouseY=0,mx=0,my=0,elapsed=0,old=0,frame=0,visible=false,paused=false
    const stop = new AbortController(), opt = {signal:stop.signal,passive:true}
    const button = cfg.control && document.createElement('button')
    const link = cfg.link && document.querySelector(cfg.link)
    const duration = button || link ? Infinity : 4.85
    const visibility=el.style.visibility
    function ink(fill,stroke,width=1) {
      if (fill) { c.fillStyle=fill; c.fill() }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke() }
    }
    function dot(x,y,r,color,ry=r,rot=0) {
      c.beginPath(); c.ellipse(x,y,max(0,r),max(0,ry),rot,0,tau); ink(color)
    }
    function path(points,stroke,width=1,fill=null) {
      c.beginPath()
      for (const p of points) c.lineTo(p[0],p[1])
      if (fill) c.closePath()
      ink(fill,stroke,width)
    }
    function grad(x,y,X,Y,...colors) {
      const g=c.createLinearGradient(x,y,X,Y)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function glow(x,y,r,color) {
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+'00')
      dot(x,y,r,g)
    }
    function spark(x,y,r,color) {
      c.save(); c.translate(x,y)
      path([[0,-r],[r*.13,-r*.12],[r*.75,0],[r*.13,r*.12],[0,r],[-r*.13,r*.12],[-r*.75,0],[-r*.13,-r*.12]],null,1,color)
      c.restore()
    }
    function paint(t) {
      c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
      c.clearRect(0,0,w,h)
      c.save()
      c.lineCap='round'; c.lineJoin='round'
      // A copper helix comes out of the jacket, then closes around its conductors.
      const stretch=sin(PI*min(1,t/4.85))**2, mid=h*.51
      const amp=h*.34*stretch
      const strands=[]
      for(let i=0;i<100;i++){
        const u=i/100, seg=[]
        for(let j=0;j<2;j++) {
          const f=u+j/100, a=5*tau*f-3*t, envelope=sin(PI*f)
          seg.push([w*f+amp*.5*envelope*sin(a),mid+envelope*(6+amp*cos(a))])
        }
        strands.push({z:sin(5*tau*u-3*t),seg,u})
      }
      strands.sort((a,b)=>a.z-b.z)
      for (const {seg,u,z} of strands) {
        const open=stretch>.24 && abs(u-.5)<.37*stretch
        path(seg,open?'#472212':'#1e1b18',open?10:15)
        path(seg,open?'#d07127':'#45403a',open?8:9)
        for(let i=-1;i<=1;i++){
          const copper=seg.map(([x,y])=>[x,y+i*(open?2.9:1.6)-.7])
          path(copper,i===0?'#ffda83':i===1?'#a44519':'#f9903e',open?2:1.1)
        }
        if (abs(fract(t*.76)-u)<.019) glow(...seg[0],12,'#ffe19cb0')
      }
      c.restore()
    }
    function tick(now) {
      frame=0
      if (!visible || paused || document.hidden || reduced.matches || !canvas.isConnected || !w || !h) return
      if (!old || now-old>=1000/36) {
        elapsed=min(duration,elapsed+(old?min(65,now-old)/1000:0))
        old=now
        mx=mix(mx,mouseX,.12); my=mix(my,mouseY,.12)
        paint(elapsed)
      }
      if (elapsed<duration) frame=requestAnimationFrame(tick)
    }
    function wake() {
      if (frame) cancelAnimationFrame(frame)
      frame=old=0
      if (visible && !paused && !document.hidden && !reduced.matches && elapsed<duration) frame=requestAnimationFrame(tick)
    }
    function layout() {
      const a=el.getBoundingClientRect(), b=host.getBoundingClientRect()
      let x=a.left-b.left-host.clientLeft,y=a.top-b.top-host.clientTop
      w=a.width;h=a.height
      const phone=innerWidth<760

      const off=reduced.matches || w<2 || h<2
      if (button) button.style.display=off?'none':'grid'
      style.display=off?'none':'block'
      if (off) { if (cfg.replace) el.style.visibility=visibility; wake(); return }
      style.left=x+'px'; style.top=y+'px'; style.width=w+'px'; style.height=h+'px'
      const dpr=min(devicePixelRatio||1,2,sqrt(1600000/(w*h)))
      canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr)
      paint(elapsed)
      if (cfg.replace) el.style.visibility='hidden'
      if (button) {
        button.style.left=(x+w-37)+'px'; button.style.top=(y+h-37)+'px'
      }
      wake()
    }
    if (button) {
      button.type='button'
      Object.assign(button.style,{position:'absolute',placeItems:'center',zIndex:'4',width:'32px',minWidth:'32px',height:'32px',minHeight:'32px',borderRadius:'50%',padding:'0',margin:'0',border:'1px solid #aaa6',background:'#131518c9',color:'#fff',font:'bold 12px/1 system-ui',letterSpacing:'0',cursor:'pointer',pointerEvents:'auto'})
      function label() {
        button.textContent=paused?'▶':'Ⅱ'
        button.title=(paused?'Play ':'Pause ')+cfg.control
        button.setAttribute('aria-label',button.title)
      }
      label()
      button.addEventListener('click',()=>{paused=!paused;label();wake()},opt)
      host.append(button)
    }
    if (link) {
      const follow=()=>{ paused=link.getAttribute('aria-pressed')==='true'; wake() }
      link.addEventListener('click',()=>requestAnimationFrame(follow),opt)
      follow()
    }
    function replay() {
      if (!button && !link && !reduced.matches && elapsed>=duration) { elapsed=0; wake() }
    }
    host.addEventListener('pointerenter',replay,opt)
    host.addEventListener('pointerdown',replay,opt)
    window.addEventListener('pointermove',e=>{
      if (!visible || paused || reduced.matches || elapsed>=duration) return
      const a=canvas.getBoundingClientRect()
      mouseX=sat((e.clientX-a.left)/w)*2-1; mouseY=sat((e.clientY-a.top)/h)*2-1
    },opt)
    document.querySelector('.instrument')?.addEventListener('change',()=>{ elapsed=0;wake() },opt)
    const io=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;wake()})
    const ro=new ResizeObserver(layout)
    io.observe(canvas); ro.observe(host); if(host!==el) ro.observe(el)
    window.addEventListener('resize',layout,opt)
    window.addEventListener('load',layout,opt)
    document.addEventListener('visibilitychange',wake,opt)
    reduced.addEventListener('change',layout,opt)
    layout()
    return () => {
      stop.abort(); io.disconnect();ro.disconnect();cancelAnimationFrame(frame)
      canvas.remove(); if(button) button.remove()
      if(cfg.replace) el.style.visibility=visibility
    }
  }
  let current, unmount
  function find() {
    const target=document.querySelector(cfg.target)
    if (target===current && (!current || current.isConnected && document.querySelector('[data-kinetic="'+cfg.id+'"]'))) return
    if (unmount) unmount()
    current=target; unmount=target && mount(target)
  }
  function init() {
    find()
    if (cfg.dynamic) new MutationObserver(()=>{if (!current?.isConnected || !document.querySelector('[data-kinetic="'+cfg.id+'"]')) find()}).observe(document.body,{childList:true,subtree:true})
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true})
  else init()
})()

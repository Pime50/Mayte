/* ===========================================================
   Para Mayte ❤️ — script principal
   Nieve, pingüinos, revelado por scroll, carta escrita a mano,
   contador en vivo y easter eggs.
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. NIEVE — varias capas para dar profundidad
  --------------------------------------------------------- */
  (function snow(){
    const canvas = document.getElementById('snow-canvas');
    const ctx = canvas.getContext('2d');
    let w, h, dpr;
    function resize(){
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    resize();
    window.addEventListener('resize', resize);

    const layers = [
      { count: 30, speed: [10,22], size: [1,2.2], drift: .3, alpha:.55 },
      { count: 22, speed: [22,38], size: [2,3.4], drift: .6, alpha:.75 },
      { count: 14, speed: [38,58], size: [3,4.6], drift: 1,  alpha:.9 },
    ];
    let flakes = [];
    function spawn(){
      flakes = [];
      layers.forEach((layer, li) => {
        for(let i=0;i<layer.count;i++){
          flakes.push({
            x: Math.random()*w,
            y: Math.random()*h,
            r: layer.size[0] + Math.random()*(layer.size[1]-layer.size[0]),
            vy: layer.speed[0] + Math.random()*(layer.speed[1]-layer.speed[0]),
            drift: layer.drift,
            phase: Math.random()*Math.PI*2,
            alpha: layer.alpha
          });
        }
      });
    }
    spawn();
    window.addEventListener('resize', spawn);

    let last = performance.now();
    function frame(now){
      const dt = Math.min((now-last)/1000, .05);
      last = now;
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle = '#ffffff';
      flakes.forEach(f=>{
        f.y += f.vy*dt;
        f.phase += dt;
        f.x += Math.sin(f.phase)*f.drift;
        if(f.y > h+6){ f.y = -6; f.x = Math.random()*w; }
        if(f.x > w+6) f.x = -6;
        if(f.x < -6) f.x = w+6;
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------------------------------------------------------
     2. REVELADO DE ELEMENTOS AL HACER SCROLL
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){ en.target.classList.add('in-view'); }
    });
  }, { threshold: .35 });
  revealEls.forEach(el=>io.observe(el));

  /* ---------------------------------------------------------
     3. PANTALLA 1 — pingüinos caminando + título + botón
  --------------------------------------------------------- */
  const azulIntro = document.getElementById('pingu-azul-intro');
  const rosaIntro = document.getElementById('pingu-rosa-intro');
  azulIntro.classList.add('pinguino--walking');
  rosaIntro.classList.add('pinguino--walking');

  // huellitas mientras caminan
  spawnFootprintsDuring(azulIntro, 3200);
  spawnFootprintsDuring(rosaIntro, 3200);

  setTimeout(()=>{
    azulIntro.classList.remove('pinguino--walking');
    rosaIntro.classList.remove('pinguino--walking');
    document.getElementById('intro-title').classList.add('show');
    setTimeout(()=>{
      document.getElementById('btn-comenzar').classList.add('show');
      document.querySelector('.scroll-hint').classList.add('show');
    }, 500);
  }, 3300);

  document.getElementById('btn-comenzar').addEventListener('click', ()=>{
    document.getElementById('s2').scrollIntoView({behavior:'smooth'});
  });

  function spawnFootprintsDuring(el, duration){
    const start = performance.now();
    const interval = setInterval(()=>{
      const t = performance.now()-start;
      if(t > duration){ clearInterval(interval); return; }
      const rect = el.getBoundingClientRect();
      const fp = document.createElement('div');
      fp.className = 'footprint';
      fp.style.left = (rect.left + rect.width*0.5 + (Math.random()*10-5)) + 'px';
      fp.style.top = (rect.bottom - 6) + 'px';
      document.body.appendChild(fp);
      setTimeout(()=>fp.remove(), 3500);
    }, 260);
  }

  /* ---------------------------------------------------------
     4. PANTALLA 5 — globo de pensamiento
  --------------------------------------------------------- */
  (function thoughts(){
    const bubble = document.getElementById('thought-bubble');
    const textEl = document.getElementById('thought-text');
    const seq = [
      'Súper recomendable tener novia.',
      'No...',
      'Súper recomendable tener a Mayte. ❤️'
    ];
    let started = false;
    const target = document.getElementById('s5');
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting && !started){
          started = true;
          runSequence();
        }
      });
    }, {threshold:.5});
    obs.observe(target);

    function runSequence(){
      let i = 0;
      show(i);
      function show(idx){
        textEl.style.opacity = 0;
        setTimeout(()=>{
          textEl.textContent = seq[idx];
          textEl.style.opacity = 1;
        }, 350);
      }
      function next(){
        i++;
        if(i >= seq.length) return;
        setTimeout(()=>{
          show(i);
          if(i < seq.length-1) next();
        }, 1750);
      }
      next();
    }
  })();

  /* ---------------------------------------------------------
     5. PANTALLA 9 — carta escrita a mano
  --------------------------------------------------------- */
  (function letter(){
    const paragraphs = [
      'Mayteee...',
      'Honestamente no sé qué escribir, estar contigo es un sentimiento que no puedo explicar.',
      'Gracias por todo lo que haces por mi y por ser quien eres.',
      'Siempre puedo encontrar paz contigo, hagamos lo que hagamos me siento en tranquilidad y en que todo está bien estando juntos.',
      'Me has ayudado mucho a ser una mejor persona y también he aprendido mucho contigo.',
      'A veces pienso y digo "súper recomendable tener novia" pero pensándolo bien no es el hecho de solo tener novia sino que eres TÚ.',
      'Porque yo soy muy consciente que tú eres una persona súper especial e única diferente a cualquiera, una en un millón y por eso te valoro mucho.',
      'Y por lo mismo yo nunca me había sentido así con una niña, solo contigo.',
      'Y cada día me enamoro más de ti.',
      'No solo por lo hermosa que eres pero también por tu forma de ser y todo lo que haces por nosotros.',
      'Estoy muy emocionado de llevar 2 meses contigo y que rápido pasa el tiempo.',
      'Te amooo muchoo!!',
      '– Pime'
    ];
    const full = paragraphs.join('\n\n');
    const body = document.getElementById('letter-body');
    const cursor = document.getElementById('letter-cursor');
    let started = false;
    const target = document.getElementById('s9');
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting && !started){
          started = true;
          type();
        }
      });
    }, {threshold:.4});
    obs.observe(target);

    function type(){
      let i = 0;
      const speed = 26;
      function step(){
        if(i <= full.length){
          body.textContent = full.slice(0, i);
          body.appendChild(cursor);
          i++;
          body.scrollTop = body.scrollHeight;
          const ch = full[i-1];
          const pause = (ch === '.' || ch === '!' ) ? speed*7 : (ch === '\n' ? speed*4 : speed);
          setTimeout(step, pause);
        } else {
          cursor.remove();
        }
      }
      step();
    }
  })();

  /* ---------------------------------------------------------
     6. PANTALLA FINAL — pingüinos se abrazan, corazones,
        regalo, confeti y contador
  --------------------------------------------------------- */
  (function finalScreen(){
    const azul = document.getElementById('pingu-azul-final');
    const rosa = document.getElementById('pingu-rosa-final');
    const heartsWrap = document.getElementById('hearts-container');
    let started = false;
    const target = document.getElementById('s10');

    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting && !started){
          started = true;
          azul.classList.add('pinguino--walking');
          rosa.classList.add('pinguino--walking');
          spawnFootprintsDuring(azul, 2400);
          spawnFootprintsDuring(rosa, 2400);
          setTimeout(()=>{
            azul.classList.remove('pinguino--walking');
            rosa.classList.remove('pinguino--walking');
            azul.classList.add('hug');
            rosa.classList.add('hug');
            startHearts();
          }, 2400);
        }
      });
    }, {threshold:.5});
    obs.observe(target);

    let heartTimer;
    function startHearts(){
      heartTimer = setInterval(()=>{
        const h = document.createElement('span');
        h.className = 'heart';
        h.textContent = '❤';
        h.style.left = (46 + Math.random()*8) + '%';
        h.style.fontSize = (0.9 + Math.random()*.9) + 'rem';
        h.style.animationDuration = (2.2 + Math.random()*1.2) + 's';
        heartsWrap.appendChild(h);
        setTimeout(()=>h.remove(), 3600);
      }, 480);
    }

    /* --- caja de regalo --- */
    const gift = document.getElementById('gift-box');
    const btnAbrir = document.getElementById('btn-abrir');
    const counter = document.getElementById('counter');

    btnAbrir.addEventListener('click', ()=>{
      gift.classList.add('opened');
      btnAbrir.classList.add('hide');
      launchConfetti();
      setTimeout(()=>{
        counter.classList.add('show');
        startCounter();
      }, 500);
      if(heartTimer) clearInterval(heartTimer);
    });
  })();

  /* ---------------------------------------------------------
     7. CONFETI ELEGANTE
  --------------------------------------------------------- */
  function launchConfetti(){
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio||1, 2);
    function resize(){
      canvas.width = window.innerWidth*dpr;
      canvas.height = window.innerHeight*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    resize();
    const colors = ['#cfe1f6','#f7d3e0','#ffd9a0','#ffffff','#a9c8ec','#f0aec6'];
    const pieces = [];
    const cx = window.innerWidth/2, cy = window.innerHeight*0.62;
    for(let i=0;i<130;i++){
      const angle = Math.random()*Math.PI*2;
      const speed = 2 + Math.random()*6;
      pieces.push({
        x: cx, y: cy,
        vx: Math.cos(angle)*speed,
        vy: Math.sin(angle)*speed - 3,
        size: 4 + Math.random()*5,
        color: colors[Math.floor(Math.random()*colors.length)],
        rot: Math.random()*Math.PI,
        vrot: (Math.random()-.5)*.3,
        life: 0,
        shape: Math.random() > .5 ? 'rect' : 'circle'
      });
    }
    let frame = 0;
    function tick(){
      frame++;
      ctx.clearRect(0,0,window.innerWidth, window.innerHeight);
      let alive = false;
      pieces.forEach(p=>{
        p.vy += 0.09;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= .99;
        p.rot += p.vrot;
        p.life++;
        if(p.y < window.innerHeight+20){ alive = true; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - p.life/160);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if(p.shape === 'rect'){
          ctx.fillRect(-p.size/2, -p.size/3, p.size, p.size*0.66);
        } else {
          ctx.beginPath();
          ctx.arc(0,0,p.size/2,0,Math.PI*2);
          ctx.fill();
        }
        ctx.restore();
      });
      if(alive && frame < 220){
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0,0,window.innerWidth, window.innerHeight);
      }
    }
    tick();
    window.addEventListener('resize', resize, {once:true});
  }

  /* ---------------------------------------------------------
     8. CONTADOR EN VIVO — desde 22 mayo 2026, 7:42 PM
  --------------------------------------------------------- */
  function startCounter(){
    const start = new Date(2026, 4, 22, 19, 42, 0); // mes 4 = mayo (0-index)
    const elMeses = document.getElementById('c-meses');
    const elDias  = document.getElementById('c-dias');
    const elHoras = document.getElementById('c-horas');
    const elMin   = document.getElementById('c-min');
    const elSeg   = document.getElementById('c-seg');

    function update(){
      const now = new Date();
      let months = (now.getFullYear() - start.getFullYear())*12 + (now.getMonth() - start.getMonth());
      let anchor = new Date(start);
      anchor.setMonth(anchor.getMonth() + months);
      if(anchor > now){
        months--;
        anchor = new Date(start);
        anchor.setMonth(anchor.getMonth() + months);
      }
      let diffMs = now - anchor;
      const dayMs = 24*60*60*1000;
      const days = Math.floor(diffMs / dayMs); diffMs -= days*dayMs;
      const hours = Math.floor(diffMs / (60*60*1000)); diffMs -= hours*60*60*1000;
      const mins = Math.floor(diffMs / (60*1000)); diffMs -= mins*60*1000;
      const secs = Math.floor(diffMs / 1000);

      elMeses.textContent = months;
      elDias.textContent = days;
      elHoras.textContent = String(hours).padStart(2,'0');
      elMin.textContent = String(mins).padStart(2,'0');
      elSeg.textContent = String(secs).padStart(2,'0');
    }
    update();
    setInterval(update, 1000);
  }

  /* ---------------------------------------------------------
     9. NAVEGACIÓN DE PUNTOS
  --------------------------------------------------------- */
  (function dotsNav(){
    const sections = document.querySelectorAll('.screen');
    const dotsWrap = document.getElementById('dots');
    sections.forEach((sec, i)=>{
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Ir a la sección ' + (i+1));
      b.addEventListener('click', ()=> sec.scrollIntoView({behavior:'smooth'}));
      dotsWrap.appendChild(b);
    });
    const dotButtons = dotsWrap.querySelectorAll('button');
    const dObs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          const idx = Array.from(sections).indexOf(en.target);
          dotButtons.forEach(b=>b.classList.remove('active'));
          if(dotButtons[idx]) dotButtons[idx].classList.add('active');
        }
      });
    }, {threshold:.6});
    sections.forEach(s=>dObs.observe(s));
  })();

  /* ---------------------------------------------------------
     10. EASTER EGGS
  --------------------------------------------------------- */
  const toast = document.getElementById('egg-toast');
  let toastTimer;
  function showToast(msg){
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(()=> toast.classList.remove('show'), 2600);
  }
  document.getElementById('egg-star').addEventListener('click', ()=> showToast('Gracias por todo. ❤️'));
  document.getElementById('egg-fish').addEventListener('click', ()=> showToast('Pienso mucho en ti.'));

  [document.getElementById('pingu-rosa-intro'), document.getElementById('pingu-rosa-final')].forEach(el=>{
    if(!el) return;
    el.classList.add('pingu-clickable');
    el.addEventListener('click', ()=> showToast('Tuve mucha suerte.'));
  });

});

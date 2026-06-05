// ============================================================
// KOI POND SYSTEM — detail penuh + sakura jatuh ke air
// ============================================================
(function() {
    const canvas = document.getElementById('koi-canvas');
    const ctx = canvas.getContext('2d');

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    // ── WATER RIPPLES ──────────────────────────────────────
    const ripples = [];
    document.addEventListener('click', e => {
        for(let i=0; i<3; i++)
            ripples.push({ x:e.clientX, y:e.clientY, r:2+i*8, maxR:50+i*25, alpha:0.5-i*0.1, speed:1.5+i*0.7 });
    });

    // Auto ripple every few seconds for ambience
    setInterval(() => {
        const x = 80 + Math.random()*(window.innerWidth-160);
        const y = 80 + Math.random()*(window.innerHeight-160);
        for(let i=0; i<2; i++)
            ripples.push({ x, y, r:2+i*6, maxR:35+i*20, alpha:0.25-i*0.05, speed:1.2+i*0.5 });
    }, 2200);

    function updateRipples() {
        for(let i=ripples.length-1; i>=0; i--) {
            const r = ripples[i];
            r.r += r.speed;
            r.alpha -= 0.012;
            if(r.alpha <= 0 || r.r > r.maxR) { ripples.splice(i,1); continue; }
            ctx.save();
            ctx.globalAlpha = r.alpha;
            ctx.beginPath();
            ctx.ellipse(r.x, r.y, r.r, r.r*0.38, 0, 0, Math.PI*2);
            ctx.strokeStyle = '#ff6aa7';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
        }
    }

    // ── SAKURA PETALS ──────────────────────────────────────
    class SakuraPetal {
        constructor(fromTop) {
            this.reset(fromTop);
        }
        reset(fromTop) {
            this.x = Math.random() * window.innerWidth;
            this.y = fromTop ? -30 - Math.random()*200 : Math.random()*window.innerHeight;
            this.vy = 0.5 + Math.random()*0.9;
            this.vx = (Math.random()-0.5)*0.5;
            this.rot = Math.random()*360;
            this.vrot = (Math.random()-0.5)*1.8;
            this.size = 5 + Math.random()*7;
            this.sway = Math.random()*Math.PI*2;
            this.swayAmp = 0.3 + Math.random()*0.6;
            this.swaySpeed = 0.015 + Math.random()*0.018;
            this.opacity = 0.6 + Math.random()*0.35;
            // Color variants
            const cols = ['#ff2d78','#ff6aa7','#ffb3d1','#ffd6e8','#ff8cbe','#fff0f5'];
            this.color = cols[Math.floor(Math.random()*cols.length)];
            this.landed = false;
            this.landY = -1;
            this.rippleSpawned = false;
            // Splash state
            this.splashPhase = 0; // 0=falling, 1=impact, 2=floating, 3=sinking
            this.floatTimer = 0;
            this.floatDuration = 180 + Math.random()*300;
            this.sinkSpeed = 0;
        }

        drawPetal(cx, cy, rot, sz, alpha, col) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rot * Math.PI/180);
            ctx.globalAlpha = alpha;
            // 5-petal sakura
            for(let i=0; i<5; i++) {
                ctx.save();
                ctx.rotate((i*72)*Math.PI/180);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(sz*0.4, -sz*0.3, sz*0.6, -sz*0.9, 0, -sz);
                ctx.bezierCurveTo(-sz*0.6, -sz*0.9, -sz*0.4, -sz*0.3, 0, 0);
                ctx.fillStyle = col;
                ctx.fill();
                ctx.restore();
            }
            // Center dot
            ctx.beginPath();
            ctx.arc(0, 0, sz*0.18, 0, Math.PI*2);
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            ctx.fill();
            ctx.restore();
        }

        update() {
            if(this.splashPhase === 0) {
                // Falling
                this.sway += this.swaySpeed;
                this.x += this.vx + Math.sin(this.sway)*this.swayAmp;
                this.y += this.vy;
                this.rot += this.vrot;

                // "Land" = hit bottom or random point (simulate water surface)
                if(this.y > window.innerHeight*0.75 + Math.random()*window.innerHeight*0.2) {
                    this.splashPhase = 1;
                    this.landY = this.y;
                    this.landX = this.x;
                    // Spawn water landing ripple
                    for(let i=0; i<3; i++)
                        ripples.push({ x:this.x, y:this.y, r:1+i*4, maxR:20+i*14, alpha:0.4-i*0.08, speed:0.9+i*0.4 });
                    // Tiny splash drops
                    this.drops = [];
                    for(let i=0; i<5; i++) {
                        const ang = Math.random()*Math.PI*2;
                        this.drops.push({ x:this.x, y:this.y, vx:Math.cos(ang)*(1+Math.random()*2), vy:-(0.5+Math.random()*2), alpha:0.7, r:1+Math.random()*1.5 });
                    }
                    this.vy = 0; this.vx = 0;
                }
            } else if(this.splashPhase === 1) {
                // Impact — settle onto water surface
                this.floatTimer++;
                if(this.drops) {
                    this.drops.forEach(d => { d.x+=d.vx; d.y+=d.vy; d.vy+=0.12; d.alpha-=0.04; });
                    this.drops = this.drops.filter(d => d.alpha > 0);
                }
                if(this.floatTimer > 12) { this.splashPhase = 2; this.floatTimer = 0; }
            } else if(this.splashPhase === 2) {
                // Floating on water — gentle drift
                this.floatTimer++;
                this.x += Math.sin(this.floatTimer*0.015)*0.3;
                this.opacity = Math.max(0, this.opacity - 0.0008);
                if(this.floatTimer > this.floatDuration) this.splashPhase = 3;
            } else if(this.splashPhase === 3) {
                // Sinking — fade out + scale down
                this.sinkSpeed += 0.003;
                this.y += this.sinkSpeed;
                this.opacity -= 0.006;
                this.size *= 0.994;
                if(this.opacity <= 0) this.reset(true);
            }
        }

        draw() {
            if(this.splashPhase === 0) {
                // Normal falling petal — slight tilt based on velocity
                const tilt = Math.sin(this.sway)*15;
                this.drawPetal(this.x, this.y, this.rot+tilt, this.size, this.opacity, this.color);
            } else if(this.splashPhase === 1) {
                // Impact splash drops
                if(this.drops) {
                    this.drops.forEach(d => {
                        ctx.save();
                        ctx.globalAlpha = d.alpha;
                        ctx.beginPath();
                        ctx.arc(d.x, d.y, d.r, 0, Math.PI*2);
                        ctx.fillStyle = this.color;
                        ctx.fill();
                        ctx.restore();
                    });
                }
                this.drawPetal(this.x, this.landY, this.rot, this.size, this.opacity*0.9, this.color);
            } else if(this.splashPhase === 2) {
                // Floating: flatten vertically (squish to ellipse)
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.scale(1, 0.35); // flat on water
                ctx.translate(-this.x, -this.y);
                this.drawPetal(this.x, this.y, this.rot, this.size, this.opacity, this.color);
                ctx.restore();
            } else if(this.splashPhase === 3) {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.scale(1, 0.3);
                ctx.translate(-this.x, -this.y);
                this.drawPetal(this.x, this.y, this.rot, this.size, this.opacity, this.color);
                ctx.restore();
            }
        }
    }

    const petals = Array.from({length:22}, (_,i) => new SakuraPetal(i < 12));

    // ── KOI FISH ────────────────────────────────────────────
    class KoiFish {
        constructor(x, y, scale, palette, delay) {
            this.x = x; this.y = y;
            this.tx = x; this.ty = y;
            this.angle = Math.random()*Math.PI*2;
            this.speed = 0;
            this.scale = scale;
            this.palette = palette;
            this.tail = 0;
            this.tailSpd = 0.1 + Math.random()*0.04;
            this.N = 14; // body segments
            this.sx = new Array(this.N).fill(x);
            this.sy = new Array(this.N).fill(y);
            this.turnK = 0.05 + Math.random()*0.02;
            this.lerpK = 0.014 + Math.random()*0.008;
            this.followDelay = delay || 0;
            this._startTime = Date.now();
            // Wander parameters
            this.wPhase = Math.random()*Math.PI*2;
            this.wFreq = 0.006 + Math.random()*0.004;
            this.wRad = 100 + Math.random()*80;
            // Fin wave
            this.finWave = Math.random()*Math.PI*2;
            // Bubble timer
            this.bubbleTimer = 0;
            this.bubbleInterval = 120 + Math.floor(Math.random()*200);
        }

        get isActive() { return Date.now() - this._startTime > this.followDelay; }

        update(tx, ty) {
            this.wPhase += this.wFreq;

            let targetX, targetY;
            if(this.isActive) {
                targetX = tx + Math.cos(this.wPhase*0.3)*this.wRad*0.4;
                targetY = ty + Math.sin(this.wPhase*0.5)*this.wRad*0.3;
            } else {
                targetX = window.innerWidth*0.5 + Math.cos(this.wPhase)*this.wRad;
                targetY = window.innerHeight*0.5 + Math.sin(this.wPhase*0.7)*this.wRad*0.6;
            }

            this.tx += (targetX - this.tx) * this.lerpK;
            this.ty += (targetY - this.ty) * this.lerpK;

            const dx = this.tx - this.x, dy = this.ty - this.y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if(dist > 2) {
                let ta = Math.atan2(dy, dx);
                let da = ta - this.angle;
                while(da > Math.PI) da -= Math.PI*2;
                while(da < -Math.PI) da += Math.PI*2;
                this.angle += da * this.turnK;
                this.speed = Math.min(dist*0.07, 3.5*this.scale);
                this.x += Math.cos(this.angle)*this.speed;
                this.y += Math.sin(this.angle)*this.speed;
            }

            this.tail += this.tailSpd + this.speed*0.04;
            this.finWave += 0.06;

            // Segments
            const segL = 8 * this.scale;
            this.sx[0] = this.x; this.sy[0] = this.y;
            for(let i=1; i<this.N; i++) {
                const ddx = this.sx[i]-this.sx[i-1], ddy = this.sy[i]-this.sy[i-1];
                const dd = Math.sqrt(ddx*ddx+ddy*ddy);
                if(dd > segL) {
                    this.sx[i] = this.sx[i-1] + (ddx/dd)*segL;
                    this.sy[i] = this.sy[i-1] + (ddy/dd)*segL;
                }
            }
            this.bubbleTimer++;
        }

        draw() {
            const s = this.scale;
            const P = this.palette;
            const tw = Math.sin(this.tail);
            const tailAng = tw * (0.35 + this.speed*0.06);

            // ── SHADOW ──
            ctx.save();
            ctx.globalAlpha = 0.08;
            ctx.translate(this.x + 6*s, this.y + 5*s);
            ctx.rotate(this.angle);
            ctx.scale(1, 0.4);
            ctx.beginPath();
            ctx.ellipse(0, 0, 22*s, 10*s, 0, 0, Math.PI*2);
            ctx.fillStyle = '#000';
            ctx.fill();
            ctx.restore();

            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);

            // ── TAIL ──
            ctx.save();
            ctx.rotate(tailAng*1.5);
            // Upper lobe
            ctx.beginPath();
            ctx.moveTo(-12*s, 0);
            ctx.bezierCurveTo(-24*s,-6*s,-38*s,-16*s,-44*s,-7*s);
            ctx.bezierCurveTo(-36*s,-1*s,-22*s,0,-12*s,0);
            const tailG1 = ctx.createLinearGradient(-44*s,0,-12*s,0);
            tailG1.addColorStop(0, P.tailTip);
            tailG1.addColorStop(1, P.body);
            ctx.fillStyle = tailG1;
            ctx.globalAlpha = 0.88;
            ctx.fill();
            // Lower lobe
            ctx.beginPath();
            ctx.moveTo(-12*s, 0);
            ctx.bezierCurveTo(-24*s,6*s,-38*s,16*s,-44*s,7*s);
            ctx.bezierCurveTo(-36*s,1*s,-22*s,0,-12*s,0);
            ctx.fill();
            // Tail vein lines
            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.lineWidth = 0.5;
            for(let v=-1; v<=1; v++) {
                ctx.beginPath();
                ctx.moveTo(-12*s, v*2*s);
                ctx.lineTo(-44*s, v*7*s);
                ctx.stroke();
            }
            ctx.restore();

            // ── DORSAL FIN ──
            ctx.save();
            const dorsalWave = Math.sin(this.finWave)*0.12;
            ctx.rotate(dorsalWave);
            ctx.beginPath();
            ctx.moveTo(12*s, -2*s);
            ctx.bezierCurveTo(6*s,-18*s,-2*s,-22*s,-9*s,-10*s);
            ctx.bezierCurveTo(-5*s,-3*s, 4*s,-1*s, 12*s,-2*s);
            ctx.fillStyle = P.fin;
            ctx.globalAlpha = 0.75;
            ctx.fill();
            // Dorsal veins
            ctx.strokeStyle = 'rgba(255,255,255,0.12)';
            ctx.lineWidth = 0.5;
            for(let v=0; v<3; v++) {
                const bx = (9-v*6)*s;
                ctx.beginPath();
                ctx.moveTo(bx, -2*s);
                ctx.lineTo(bx - 3*s, (-10-v*4)*s);
                ctx.stroke();
            }
            ctx.restore();

            // ── PECTORAL FINS ──
            ctx.save();
            const pecWave = Math.sin(this.finWave*0.8)*0.25;
            ctx.rotate(pecWave);
            ctx.beginPath();
            ctx.moveTo(6*s, 4*s);
            ctx.bezierCurveTo(2*s,14*s,-6*s,18*s,-12*s,12*s);
            ctx.bezierCurveTo(-7*s,6*s,-1*s,3*s, 6*s, 4*s);
            ctx.fillStyle = P.fin;
            ctx.globalAlpha = 0.65;
            ctx.fill();
            ctx.restore();

            // ── VENTRAL FIN ──
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(-4*s, 5*s);
            ctx.bezierCurveTo(-8*s,13*s,-14*s,14*s,-16*s,8*s);
            ctx.bezierCurveTo(-12*s,3*s,-8*s,3*s,-4*s,5*s);
            ctx.fillStyle = P.fin;
            ctx.globalAlpha = 0.55;
            ctx.fill();
            ctx.restore();

            ctx.globalAlpha = 1;

            // ── BODY ──
            const bodyG = ctx.createRadialGradient(-6*s,-4*s, 2*s, 0,0, 22*s);
            bodyG.addColorStop(0, P.belly);
            bodyG.addColorStop(0.45, P.body);
            bodyG.addColorStop(1, P.tailBase);
            ctx.beginPath();
            ctx.ellipse(0,0, 20*s, 10*s, 0, 0, Math.PI*2);
            ctx.fillStyle = bodyG;
            ctx.fill();

            // Body outline (subtle)
            ctx.strokeStyle = 'rgba(0,0,0,0.12)';
            ctx.lineWidth = 0.8*s;
            ctx.stroke();

            // ── SCALE PATTERN ──
            ctx.save();
            ctx.clip(); // clip scales inside body
            ctx.globalAlpha = 0.14;
            ctx.strokeStyle = 'rgba(255,255,255,0.9)';
            ctx.lineWidth = 0.6;
            for(let row = -1; row <= 2; row++) {
                for(let col = -2; col <= 2; col++) {
                    const sx2 = col*8*s + (row%2===0 ? 0 : 4*s);
                    const sy2 = row*5*s;
                    if(Math.abs(sx2) < 18*s && Math.abs(sy2) < 9*s) {
                        ctx.beginPath();
                        ctx.arc(sx2, sy2, 5*s, 0, Math.PI*2);
                        ctx.stroke();
                    }
                }
            }
            ctx.restore();

            // ── COLOR PATCHES ──
            ctx.globalAlpha = 0.72;
            P.spots.forEach(sp => {
                ctx.beginPath();
                ctx.ellipse(sp.x*s, sp.y*s, sp.rx*s, sp.ry*s, sp.rot, 0, Math.PI*2);
                ctx.fillStyle = sp.color;
                ctx.fill();
            });
            ctx.globalAlpha = 1;

            // ── SHEEN (specular highlight) ──
            const sheenG = ctx.createRadialGradient(-8*s,-5*s, 0, -5*s,-4*s, 10*s);
            sheenG.addColorStop(0, 'rgba(255,255,255,0.35)');
            sheenG.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.beginPath();
            ctx.ellipse(-6*s,-4*s, 9*s, 5*s, -0.4, 0, Math.PI*2);
            ctx.fillStyle = sheenG;
            ctx.fill();

            // ── EYE ──
            ctx.beginPath();
            ctx.arc(15*s,-4*s, 3*s, 0, Math.PI*2);
            ctx.fillStyle = '#0d0610';
            ctx.fill();
            // Iris
            ctx.beginPath();
            ctx.arc(15*s,-4*s, 2*s, 0, Math.PI*2);
            ctx.fillStyle = P.eye;
            ctx.fill();
            // Pupil
            ctx.beginPath();
            ctx.arc(15.2*s,-4.2*s, 0.9*s, 0, Math.PI*2);
            ctx.fillStyle = '#050208';
            ctx.fill();
            // Highlight
            ctx.beginPath();
            ctx.arc(16*s,-5.2*s, 0.8*s, 0, Math.PI*2);
            ctx.fillStyle = 'rgba(255,255,255,0.95)';
            ctx.fill();

            // ── MOUTH ──
            ctx.beginPath();
            ctx.arc(19*s, 0, 2.5*s, 0.15, Math.PI-0.15);
            ctx.strokeStyle = 'rgba(180,0,60,0.5)';
            ctx.lineWidth = 1.2*s;
            ctx.stroke();
            // Whisker (barbel)
            ctx.beginPath();
            ctx.moveTo(19.5*s, 1*s);
            ctx.quadraticCurveTo(22*s, 4*s, 20*s, 7*s);
            ctx.strokeStyle = 'rgba(200,100,130,0.5)';
            ctx.lineWidth = 0.7*s;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(19.5*s, -1*s);
            ctx.quadraticCurveTo(22*s, -4*s, 20*s, -6.5*s);
            ctx.stroke();

            ctx.restore();

            // ── BUBBLES (occasional) ──
            if(this.bubbleTimer >= this.bubbleInterval) {
                this.bubbleTimer = 0;
                this.bubbleInterval = 120 + Math.floor(Math.random()*200);
                bubbles.push({ x:this.x+Math.cos(this.angle)*20*s, y:this.y+Math.sin(this.angle)*20*s, r:1.5+Math.random()*2, vy:-(0.5+Math.random()*0.8), alpha:0.6 });
            }
        }
    }

    // Bubble pool
    const bubbles = [];
    function updateBubbles() {
        for(let i=bubbles.length-1; i>=0; i--) {
            const b = bubbles[i];
            b.y += b.vy;
            b.x += Math.sin(b.y*0.05)*0.3;
            b.alpha -= 0.008;
            if(b.alpha <= 0) { bubbles.splice(i,1); continue; }
            ctx.save();
            ctx.globalAlpha = b.alpha;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
            ctx.strokeStyle = 'rgba(180,220,255,0.8)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
            // Bubble sheen
            ctx.beginPath();
            ctx.arc(b.x-b.r*0.35, b.y-b.r*0.35, b.r*0.35, 0, Math.PI*2);
            ctx.fillStyle = 'rgba(255,255,255,0.5)';
            ctx.fill();
            ctx.restore();
        }
    }

    // Palettes
    const palettes = [
        { // Red + white (kohaku)
            body:'#e8384a', belly:'#fff5f7', tailBase:'#c4005a', tailTip:'#8a0040',
            fin:'rgba(220,60,90,0.65)', eye:'#7b1020',
            spots:[
                {x:4, y:-4, rx:6, ry:4, rot:-0.3, color:'#ffffff'},
                {x:-5, y:3, rx:4, ry:3, rot:0.5, color:'#ffffff'},
                {x:9, y:2, rx:3, ry:2.5, rot:0.1, color:'#e8384a'},
            ]
        },
        { // White + pink (shiro)
            body:'#f5e8ef', belly:'#ffffff', tailBase:'#ffb3d1', tailTip:'#ff6aa7',
            fin:'rgba(255,140,190,0.6)', eye:'#4a1030',
            spots:[
                {x:2, y:-3, rx:7, ry:4, rot:-0.2, color:'#ff6aa7'},
                {x:-6, y:2, rx:5, ry:3, rot:0.4, color:'#ffb3d1'},
                {x:10, y:-1, rx:2.5, ry:2, rot:0, color:'#ff2d78'},
            ]
        },
        { // Orange + white (sanke)
            body:'#e86820', belly:'#fff8f0', tailBase:'#c44400', tailTip:'#7a2200',
            fin:'rgba(220,100,30,0.6)', eye:'#5a2000',
            spots:[
                {x:5, y:-3, rx:5, ry:3.5, rot:-0.4, color:'#ffffff'},
                {x:-4, y:4, rx:4, ry:3, rot:0.3, color:'#ff2d78'},
                {x:8, y:3, rx:3, ry:2, rot:0.2, color:'#ffffff'},
            ]
        },
    ];

    const fishes = [
        new KoiFish(window.innerWidth*0.3, window.innerHeight*0.45, 1.35, palettes[0], 0),
        new KoiFish(window.innerWidth*0.6, window.innerHeight*0.5,  1.10, palettes[1], 350),
        new KoiFish(window.innerWidth*0.5, window.innerHeight*0.6,  0.85, palettes[2], 700),
    ];

    // Cursor aura
    let cursorT = 0;
    function drawCursorAura() {
        cursorT += 0.05;
        const r = 10 + Math.sin(cursorT)*4;
        ctx.save();
        ctx.globalAlpha = 0.18 + Math.sin(cursorT)*0.05;
        ctx.beginPath();
        ctx.arc(mx, my, r, 0, Math.PI*2);
        ctx.strokeStyle = '#ff2d78';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 0.07;
        ctx.beginPath();
        ctx.arc(mx, my, r+8, 0, Math.PI*2);
        ctx.stroke();
        ctx.restore();
    }

    // Main loop
    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        drawCursorAura();
        updateRipples();
        updateBubbles();
        petals.forEach(p => { p.update(); p.draw(); });
        fishes.forEach(f => { f.update(mx, my); f.draw(); });

        requestAnimationFrame(loop);
    }
    loop();
})();

// Navigation
function switchTab(tabName) {
    const tabBeranda = document.getElementById('tab-beranda');
    const tabWorkspace = document.getElementById('tab-workspace');
    const btnBeranda = document.getElementById('btn-beranda');
    const btnWorkspace = document.getElementById('btn-workspace');

    if (tabName === 'beranda') {
        tabBeranda.style.display = '';
        tabWorkspace.style.display = 'none';
        btnBeranda.className = 'nav-btn active';
        btnWorkspace.className = 'nav-btn inactive';
        clearAllTimers();
    } else {
        tabBeranda.style.display = 'none';
        tabWorkspace.style.display = '';
        btnWorkspace.className = 'nav-btn active';
        btnBeranda.className = 'nav-btn inactive';
        loadDaftarFile();
    }
}

function switchSubTab(subTabName) {
    const panelCode = document.getElementById('panel-sub-code');
    const panelExplain = document.getElementById('panel-sub-explain');
    const btnCode = document.getElementById('btn-sub-code');
    const btnExplain = document.getElementById('btn-sub-explain');

    if (subTabName === 'sub-code') {
        panelCode.style.display = '';
        panelExplain.style.display = 'none';
        btnCode.className = 'tab-btn active';
        btnExplain.className = 'tab-btn inactive';
    } else {
        panelCode.style.display = 'none';
        panelExplain.style.display = '';
        btnExplain.className = 'tab-btn active';
        btnCode.className = 'tab-btn inactive';
    }
}

function clearAllTimers() {
    if(p17_ss2_timer_ref) clearInterval(p17_ss2_timer_ref);
    if(p18_timer_ref) clearInterval(p18_timer_ref);
    if(p19_marquee_timer_ref) clearInterval(p19_marquee_timer_ref);
}

function loadDaftarFile() {
    currentPertemuan = document.getElementById('select-pertemuan').value;
    const container = document.getElementById('container-file');
    container.innerHTML = '';
    const files = databaseKode[currentPertemuan] || [];
    files.forEach((file, index) => {
        const button = document.createElement('button');
        button.className = 'file-btn ' + (index === 0 ? 'active' : 'inactive');
        button.onclick = () => selectFile(index);
        button.innerHTML = `<span>📄 ${file.nama}</span><span class="file-btn-sub">${file.deskripsi}</span>`;
        container.appendChild(button);
    });
    selectFile(0);
}

function selectFile(index) {
    activeFileIndex = index;
    const container = document.getElementById('container-file');
    const buttons = container.getElementsByTagName('button');
    for(let i=0; i<buttons.length; i++) {
        buttons[i].className = 'file-btn ' + (i === index ? 'active' : 'inactive');
    }
    const fileTerpilih = databaseKode[currentPertemuan][index];
    document.getElementById('display-title-code').innerText = fileTerpilih.nama;
    document.getElementById('code-block').innerText = fileTerpilih.code || fileTerpilih.kode;
    document.getElementById('live-output-content').innerHTML = fileTerpilih.output;
    document.getElementById('display-title-explain').innerText = fileTerpilih.nama;
    document.getElementById('explanation-content').innerHTML = fileTerpilih.penjelasan;
    clearAllTimers();
    if(currentPertemuan === 'pertemuan17' && fileTerpilih.nama === 'slideshow2.html') p17_start_auto_ss2();
    if(currentPertemuan === 'pertemuan18') p18_start_clock_loop();
    if(currentPertemuan === 'pertemuan19' && fileTerpilih.nama === 'Membuat_MARQUEE.html') p19_start_marquee_loop();
    if(currentPertemuan === 'pertemuan8') {
        const box = document.getElementById('p8-js7-box');
        if(box) {
            var d = new Date();
            var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
            var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
            box.innerText = days[d.getDay()] + ", " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
        }
    }
}


// ============================================================
// PIXEL ART 8-BIT LOGIN BACKGROUND ANIMATION
// ============================================================
(function() {
    const canvas = document.getElementById('pixel-login-canvas');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');

    // Load the 8-bit pixel art image as background
    const img = new Image();
    img.src = 'data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAAImlsb2MAAAAAREAAAQABAAAAAAD6AAEAAAAAAAA++wAAACNpaW5mAAAAAAABAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgQAMAAAAABRpc3BlAAAAAAAAAWgAAADKAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAD8DbWRhdBIACgoYIez5LBAQ0GhAMup9EUABBBBBQNl/dAZjufvcnOmhDJ+K05gZpqbGjE1PdeAR1IyHH/rXqRQqfpZHfCMQIY7ps+scmPou/JjssNGPFbg/V4TFyzWDh8qzG2dZV0DCA55Myi1khskS2VI0BONwkWlyPw9zCAgNT4d/NtRD0yrL5EEXyfADnJdKc06FFqDhWyK53cXWO7pYUHylfi9LnZCiwjm2ao71IeoPq/B8zLNO3DnJXpOHl8lVMjqhBflqzbJ3RA6S7c2yVkKWBf8G0lOxJVh1pRTTuaI6oRFh4mJIEkQkcyZTVF0X0MiOCF9VuqYG8bmOQ083nTQLuG+vcJqmu9AVh/0iOepsE2xoq0zfcUl8/LcCFVTvg3jgTB+loT3SFuhqRYqm2tZJh4FJxfMsmn0w+a8Rk60O+dvXQwi+hqHtWXD03sHeqrMNHGX67z2QaMkXu7YWJMYWpoqQo0pu3di2BBfI9/3UnHwJXRaZZebF0P6mt8cd7cvJPthau8G/O2ZmizQQI3Ve2yogE61ztcRTDVKgBuUoW/XAmTRjLWI6qV7YM9EqpgvAjSV93ZibKy0weNK0QYB5JrUYMq+3XpfNfZ3UlytDUx8p+49NPP8Z//8oegAjq1eBmiE0PViPKI2I0fBXQty+RxAKUoWVmF9f1mMrVhEDhlNqa8LT6bRkCi9VvW8j7+lrfVothbXUuFBledPqrKxYcwUDA5yZMFNMKJ/w7bKeqWwN6PDNE6hHTDfBEmqw58s0vGoiyLueR0TCIjFr3frE1sTfvplx9QH6r6cWRxsBux0olkBXmm4h6jYFGF7tnXNEjB8W7SEZtVn6InTjUCBWikQN+lhAr4OcTo9ZuvuC7nkG1fe4YdEZIe5ZlzSEIsygGgx5zmuRjsLXUNthF2QT9HI4DD6+/LrcHtjSGqLmvBYVTf0RSuw8cB62hnHllsYR4esOl+eesV+IkS8QdsKhvI3B/ZyY127zOdq+EvbfuRQH8eI9qGC6WQ0rwqMMTBOqGLF+KVhSODMzKKyAzAflxW2WDDZQFqOAt65E1B+FNtxiZ6jFvCwFFaePVJG0U8e9z2Dbd+zbWty/fKV4GqKA7ImS9Gt6ambfOXxzYGurrIk40CQCYD/o0um4e29DkB+P5FG+16WZHRtZkEhwXuY3fagpiiQuT1VU9mtFkA9jVcw4QgoIaGExU7qRTn0inS1Qs+iGnHtaoYRFG4ey32hK0J/fv5jTED1FpMqr0S9Gq7n3AJOyKXi1c5n+dOPi7XNzygifjEegWklNkZ1+/rTXPABZ1L3b1/SBSEc8J+H6PZzJFpki4BV/F4ZfeigWQ4OKBe5rcl3nxhxJB2lCSKJEHKNz7q4NrbFgtmYA2HuwVzw0gCQO/+2Ay8sC6iSaEgb0WHj2Au0KYrr5NhP8hhrcb7Bqr/2vCS1+I+BNR8x7qnrR4AnyDpogGhFxw7Bc+JKlzleGAONUCet/cm1sQcBrhJMh4TZucUFFhIf5nyT5+07WVjB54QjGFr5R6ZJwHj8B6H5YVUNM7B1uDtW/jlnFwSGT8xReXsBM+nllPzJTIPPwZ790P7MFmQJvXKa8BfxpTYS3U4tJ4DOuw34m2XSwqajzgyDn96OU/YoRLY9Eo2azJm9HxRhsxq4WBpVPOBcpy36B202nT36a5+GdUe8tJjezYN0JlorocnWRGVMydrJWWRPyqphnbUgeIPGzdESHDfF0lcS4H/cnxvqbSaDOIr2V6dfgi7X8yz7FotuNqda+6W/tjeCApmejNCu+Ed46GN7CicsLhypL4wnelhRTHqtTtKb7owVj6prSqCI3JiQXP7Htjyg+u127dqmAhE7TjCyQijbHUHklHdpmBKD6c4Xph+ykiYM4eIxOv8Jv2iJ8Yt+qtfMmXzq1hxJO6vaSeACyyx/7x2lR8aQ0CmGbduVYcfQHTentrYu53ClZog5BcyOdE+AOSazL3TCEsjgNfgOF5u7cMZ90tXCl2fvXert/bKjdDOicipeaGqvExSdSbQFAuU4c+1X3sPM8lcPekQfDXlxVUPukOMG5dLBbaCnmzHrqFepcs//H2bAHpljk+uXJhdBj0K7kq9ZkPTVn4UoLAIkozGd6AspSUMGHeQD+gL0n5iPGioJ+6JspDwSpvXsYjyut2zcJ9v6/Pu4zrmOboH8bt1KqW2voPdSh3Mgz10AfUPmFOwfa1KtU0w+vE5b7Qe0dIbEKVy8hKYwK9MkOPZyePMXGus94IegBG+UInAVQPtzyJNOnAnQNC1XcYMnUNZ5DTSlQ+rmg/X6o3gtJvAz8oPa5X9/wssigJmtO3x/kkGTDvF3U0ae3oIkkFTd2Mb0lqbWLbIGe1WWaO8Lf6nEQczbZcSKhTnUD2wDFTgxFspW/JEfnVLaQejFqoG6Da6AEQIH9PmuZHymPa5DJXcH1aGVGtJa1na7C7MpJQN8Nge3dJfU5MKvcXxbHpLZc4q344GaDoDxKaLk6CkTgqhGcw7e3AB1DXD5C6cPWq2a5hm5NyrSZ6YLqFBfN3Cryc5ixYbI+ZbCCT4UD/MD+9RcZBZ5TfY6dtGz4eyi6FICZVVzDmnhIdxs+4fHdAPtxy+81HPUBaFBViRF9FZ22ZXTFh/N8iZ7dMiWV2sqJJL++OxrNu744aJ8meqJZnWtt+T0tcIcwzamrJcjZsOEPtrUkABIBGzK4+JNLyVzA2uJ97l4AsAehsK/3y90DqGcSW9ZSY3Uo4OIJ4L7r+h1lFXXMpMJQMBoglEgIemE/ask/S/cRmWCl76CftHs2Cyo3/VJqMfZXtWBSiOnwXl4YIQl1Q+dG7ymis0ARK9Dw5T7UW8R4duvciVqo62ucsh+yyFc4PtzwsJtavMb9RfGblsuSaw7VV0srufKM9AR8t6U8loRseuZDkYrFPR0ZMDlY5YHlgxw2reBooXUXPHmRgMS/GHHKpfPd9q/0792WkQKUkWm+QuJg3usrSr1gxxaVhhF2LGqdX6Xyu0bmvRUrcCh9DRxXDdxfAmQBwh78x5nQr5vjCczdnolEGH0k/BSgnl7PjQOXt+8XV6A4fPQFWj0ouRuw0v14DLAEo8VQn0jqFbpzcJkqiI17ibIAdebVpuGKhNtY2qRtRgRfmVn+bS918mc09XUJ6jp1wbwCGYTq3jucS2uRCobbDaQMzlKcIqXvZmtmD510P38LUPNdpSoUNwVYN/et7u1D1Jkne5YG4z/FyDbqfOUh2u4VBYmLQ5lFUEZKbskuh8CqPn6DVunKvt6PmH1GZeRejOx3gJhRv/in/3DU6KIDVkvEtQfvY8r3svCZwjkv3ZynQQFkJBGnFITW/1imnCDemtwjAX+61LgxC/osJgZ85SAoM+NUq4e/Sfw63/v6RVOLI02DJZlx+rXYCXXuz95zadNFKpjGK9HwZhiAA6e9Csh7UW0hliWCWMkxEMoQNNhDhNx7kXK+e/dAZ6mIl8hnWMNTuXiCPAsbOK7nN5/L0Hm1yJS4uY7PcnlJbgSio3lmugFoewuHDbf5aazNUDnacjRW2HiOlfRQpgMvwjt1teqwM+/6yjKcv+sKyrvVeuNyLnLZqfibj/ZfKEIl1Vo8dkDnI1Uoo5HvaBPXV2y6QYnR4ISq3A7tO3iMARNeOdst0FDQHKuOztDrd2c+gmLrUxU7Ul2C9jthR/NQTq0Z8g47AE6UtCDyVBTeNpTz/Yvg8namfKzxzcsueymVV0w30lUteYOMA9OIJwG1JeLWhKxgODLrBxVdoZyLEfxUjvTBY5zb1YAysQga/X8bbpaTOPx0WxiiKDhi6xcn6AoXhsb2MxOpr02ZiCFnL2nVFFsBLP2vB2xGHyzBxBh3o1JZIUkpLNxQ1EMam6/vieZ+OT0s7RM4N0hgr3KkUwmJC0Jm/PnuBLa2F0Wb+nDd1hqgdAo9dzWxzKmleOHoFM25M+usejaEo6ngIoL9eu+nfZ1q31gNFxCXAU8dUDtbf1/au6uZy41ga7REG65JVdtdbdsdS5lxt8jcr0LnX+LjhEzfcclyw8hsK986TSDFGQHYzWnK01OvT1LkQtMuMnhlxdUh5UKNql76MMBdWZKcymezN+mcY+L9OGUTWEpA5GDnUiBWEUh3m9T/d8ZWCMiG/J8Pr5sX7l+ovR1URTojn2R69fiFMbQ1/BmC7M18j4GBup5Sw6T315nb3/Ry871vT/ieDZl8kTh1FVOldsCdsu4J5sNSx0P+0O8F9FzOXpEI7aQChXrcIbWEMyeaku7PRY6RmxqJi6RsO0K0FnsoDYfdCzwHzIwPheMnZWnIevs//g8ZQ3rTRTpBYBA8dF+32DgE9hpXLUEYblEZTx6Z7+uQ4ZhPuIKi0UqcZZuR8rReqcA6oKS/qAOC7gWavE4uXKFrDe5ibxVUyg8avR4Jds0ca1l28nWdNeNuGD4gKpklIFjR9FsmB5OZS14AW+qfCQQAJGGJLIlrUK6Q+t4/G3B4Dwpc9SxoAAODE9qfKW1Ni7AYRawhHOB1ANhCq0dxAI0DSB0hMifnXMLBY0La2zKqdI0IpsKi6XvX73elMkdOq7nh6666zmh7KOGlcGyavMQI+Dimbn8izlEDt/DLXjKoGDTbc8zMRiiWsHX4Hgzxcf+SnQVNI2FUwflIC2IWOj9ohlvGgneF3tbtABQoW6P9QvYje7j1yusXBWcAX2oM1ShIT94I/UzwXrYePvW42eY3qVdmAfizX27ShANgwZIN0mp8CJgtN0qS132rM4bGeChCFsXmRamqcTQxWUMDB+UGY9zO8R5/1laeUWiXtRdVqwoxmuzThDbilaGfm5y7pU5l+7+THIZ6StxoPH/KLxeuP3KYdhPKnSYzlgN3V5842K/bxUUk+w8v7dYjd1sU6N/iFzomU8458A0MVcfZmr76WAyUc+mQEFNmleQqNqN77A252O8/ol84Ui/PGRjNC1pNMRnUJgMFsL0zET09kQzTLELiPJ8jd4xj3vRT5Cl2Xoh/M7X6eTe0p1NZ4K9mGJu2n1WkNPDb3gLZWo2ewwmZ++eP/LwiapufMxY1tovCjADopzHZa78AwZ3T9VcV/PPslU0j7qd91SsGgQgdPPWcez7gcQ0kG40B6sdNWZFlnBApH8BjDD+ya+ez+zf1V0x7LTwPR7EkMaGy3RKsVced3hNZKCriRH+hH4K7ZZpiMWzTich1SotUXn5xjSNhCVdSNMV6wMLn81Ptbgx8rngqDne5qVuxMo00zwlK1jexEhYKip40rqXYMn0e0xWbx//SPNCu0yeXkQA22aSJFsiBcAtvxdCZEAQXicDO4cDwob0dFb02NRstcy0dL4fXeLpSbD/EFFsMs91uf6lweISGulA0uCNbypZOIST9Acryqq/9xGV4fx2G305SXdfT0oilWGlOuHpuAnAwHmNedf81mkF/WT6DuLzoc6igWz+M/7838JXoDNgz/BSCZdbPzE0ZwEhd83/u24bTPHUJIqhy5wwFIgVbfnq//MnR54vZWkJBrSLQ/kiLIJGwDdFDr7Wj51Pa1f/pDXNdicbJ+o7QuytZLoN5L7LzwGKQK0wrVI1Jw16DOqVYHP/nR4sgiBIGkVfoCCNwPlaML27zAGVNKAowXlQWKboadzQcbdkRL5+VyxHfcYlN0IISvYAWhGJmWUWNLmdrprHyUpmknXyb6Nsge+EsyR7G9ohLI7XJljRETho5EURFXqAXQZO+VECRT3sf3kPViJd1n/qJshs2I20Ga4SkuMdEk6gPFwn/xb2vEcp5+03pEVXMavIu5lWhpn/TPtCJwTAuP7BceZu5zR/M/+W9I3jTbRZHx61z/1ryoKP7ZwBb90fpNSej4Ldl5Qx/PLTBZLrpxjoj7miNah7rK1LskOFTo5YrA4o1Ep8V/YfqLAibiE8U3DbWptjwqwRVMuChZbCRxWIrVCCWzZeUkNtrbsJ/VemhgFYX3/NDMMs5ZizK0Hqf3SsRO7fJTXzHlBR1UUl07DfkHqUfIqFiZjcmxwBEfJTBONKo9S7XJn3W1EOfiB8PIT7t3YX9MWkSYpvEG5Y1Q/Z7BYTEoqDZsPMsJyp5O1wmFK8QDNh5+TtOg+85sdaNlwuiPhI7p46taVxavfkClnPBhzjo9g46PobrDLeNOnrY+RSWkPqbKw+vLlP7TghOfNF0RSi4VILbYl8TF14fLikafpwHmgxddAEdx8mV0YAuMYbHpTTTv3/ENSuKyBmDoRBZMiuOcF+NFqkIFLqjvvWPBg7D8E+6q9tjYpcs4/k74kxITZm0iJo4wC6DJuBtipgToP9eQwIoE011eeFwtjObRBK+15KXUBirf7Mt7jGnvlIu3hG4BYZY2d26aenf+N5PxP8hmdwRD5CcXRSWEsG8GjIjI+i2Mho2W7P+frLLd6FvexmxrbnK24X9Xg0buGFrgqL/4cowBaIVYgo7BOpRjPQBNan9Z1N1Uu2lkB9YOYg7zgZTpIk9AyF6LLlemgJLfmXqoYcyf4NOOg50ggwu8WgjrHvxAoHxTrC5hqIeW61ORmO1MqwFJBSGkFHym/WrViPXRWgg4PhnKNzx2yq2QiVpBvFUpSC8Ow4gBxjX8W9BYYXMPipRiEoo+kFYhbTAzlAwNjE9QkpZMf6InZWob5tATnrmeHmnLtDZoRvL8NlYcyLAiQKJmjL5Td69rSG3AWhotI2YtJCoENSXdckPy5NZpqT1x7jj9gwTH/9CbpcEpSvcoxYGLA3ICC9sdkMCiw0rVncm7lKDX8TTBqRGTepKqhFAH+KR9y9kKaMlmpuMgG3y3xnESbSLrCWDy9sWBaMHeraB9dfy1FMA3M/CWiTcGj1M+2HDGvEmqBXTTlkWeM7WW/wInzl/GcUj0sQZvqTEdBzDuL+poxzl7D0kN35retrXoeVaFMoCFo7RuDaSBYlW3e6uzguYwxilpeteypPHkfaYe84CXGocrVDSPtTwQu0n7Vdnx5MBZAfg/tJ+okejCXe7DT/X95kdW+R9J2Fl2Rycsd5dXcGTh+K2XvQ8cGLFu+ymjLxqBCVscGsGCarkUsrO6cNvboBAwteHc28EOLSupdbRbFKz+aULEoCsEDDWd5/j27w8Lv9P2Zc8h/7DCoapglMRU6p5Tsj3iAK8pBVHY29Z2/yaTnLWrlmaOViYDLxhSRtNhoPbVgYK/dfVxjFCegKh6/0yEtoGALJu37dUPbWegJE+2ib31dw6Pa7tKrkYNWUsL58Ju4TWyzCwF3D3BgBLmQ38/Y/8rTka87BeLYTI8EtNanU6azbkYHFy9+foggzaVkwzKZkDPiWxoiAT5zNCIvn6g1Qcn49crFT6glqql4M3ifv93C4QTfQ6y+d+YtVOEe9LMTJKAR2yij06R3dAE7mPEEOPkGv44+SIlFtsiTzyW3cUtOd+calG4thUpXZrUbKVXXs9z+Ie26aijmXy7iwZEi6j/YVAhrm0P42NBBEDXt5jw0owloHpsvwfJzpPgunNxUK2/sMZsael1cKL+q8s3RaY24c2PpGVwkMTfq7Kn/h8MYH/WoEa3ZZhOCLekWzWrbE7FV9ZleDzL6gJk8ePwyKtdqE/4tlI2zVXZyLFt+6ODJBh+uSZrWVssA34YPSRD/Orf0RK1eGydcCBPUAJ0MGvgtHbVaCi3wZQU/Q0qH8LyvJ3/zP/+OM5BfX9f75w9PJfyL+w+KPn3NS1slJFmVP3gfBX/QRtlWc23lYS4+iIfU6Wo0y9NVVCJQlTPjX+kNwvW4VA2g6wkfsWLAfhuAn3Z+KhSy63B4KD1y2+6ZX7JkNe4GqREaBeQlIAUcDXlJrFer6WJDpwf/hfUwE9QjBvTokHdmqbEBc28Po0946qrBeXBiutzUlkgZGphqD7cdUxDkpdKqQHORHA1W5jPgW/1kG6hVi46cuI8Nan7kyPEizKi0Q1K379NwQ/WtqZKAbrjHJv3SNZLUJklFPXecSyVn8fFo1gZyvC4kKjPiPGCf4A8xbX6q/q1V2wokCCvBA4yxVU8uaAgJVkN7/bDwOPmaFOz4mCHBAM8zsqc4cBR1oY3nTxGpVgkr3M8iWiJ5bg7u6EcJK3SWyeR15mP4i126GUbXKYfKVfISb49XtYXFA2VNzyzb+jd0+75NTdqx3r76L/3wylp3INHot21ohqo8vHFraJDVhwnS2e0QJrHrsOIFTB+nvNmOZLVe3eagHVYwFEcUENg4eLi42WuS2539iIlUpmk9EScEaeyqb4BYEkAtBwz0Nk8FvEWvlBKvd6f0O7rWZe9VHkM47twkonppF/t+bQmQZcrsf036DLBN8Os/2nDHwR7Wq5WxtcZW4htI2n6lOZbfPOtUZIiXA0DPduNKI9xHjpMuFNjvZBOtaiUxfcorBrmuQbhJXqD2sk6y1WwI0BsCGoSY/tfUOINK+bCMxsdgilEykIk3zv1R24fn27SxSDxLYcqfk9zk4guOTuxJRVUGYbQRfqpKvOcc8TiLZhf768LYn8wsWLEfh9Q1q4dR1e4cXb7Sihqcqj5sNA2FJFlfLwn4AjbgppaI39lMq/i2v432khj9tklDbXP8J+dxmeV3RVRKHWVL095tSTSF7smi0Asa8lSCnU8CMLt88vYKukM5Jl/JnSzg95rd1cmFdDmOfwgmZiWOTZFJudQBTOlZKGblQfwSMnO5GAE/XcgR5d/DQPfqYcq6KwG4t+iFbRhpe3SGPelnIHajfa2yFrqKYVjJbfQgTVO2gdkPzV+83OGIzDuVjm4I7mFBNyQ81zlemafI8ljwOTNRhzmFOGzJ42pGa2bXWS7WUvuFfAqDn7qPlCr29g9A7WrPk0M9V7UE/FhQV8s4TOqjpmqAD+fxl3hegACDKP+wlsxYQfNMP4P3v8izsxlNV4Xbkmk21tERuEE4WfHzU1RMV9fQJ5ObY8JkvtiUo4CRYbpm569yB15eGqx2t9gayqxX/HJWfnLnVJwxZ6O1hvSiH28c1/6PmGThrkmC4yV/YjM80PMpAeoEi03TOcp4lzo8CC1eOtftwcgC/Qt+eLpXYQ+TdFAYboRa8xv5/pqLBG80AWc6U9HZhyw140uWM/WDqGtxrzbm0AQ9alIJ5MxTj3kRH0JQJrKcfcFZhG8jo4RKux29g+cNn5oSndANaC7dlly4sBA2XdPB9B9eFMe2b9IBBKIQFlYwoaO7OW+UZ/MNg7zixzXJHzIhb/YmBwEGDaAsthtEtu07TXZ7ItF4KtmTBHgJMSRwCZ2WJAi+qmZ4MceE0NYSUXctOdS4y4weC2M5abPIv9FFdVT4WuXyp+kNm7RtV8fx8AGFLsP2jXvV+O/PwyYdqVIe/C6TOP4MyfTpxq1LltIIx6dVlC1+3i9y93somWXuRZrV+dGTFwuHF5bqI0XKYPFpX+1eZJjG0djwzT+0K0VpxXCLUDtMSWU3XduWI7Ubt2zYY/uBTCK536CM0Eyk1SBqBKWiuRcQa+g8Kp94PAyC7W2PHV7AkQN771aMVU7M8Jp+0RG0CnVyWfCy5xvCkR0aDlvq60JTX+bGTorNae839cuf2r8Cp92JYCQj6fNu2xzLUFaLSfkOY2HKUnktqzbXMhHEjzpbMwqvXb1Sfnv12v2i12PpicyQvAKUDp7q4ujezYwY7Zf+uvpHG/U5FMbpLqbOHtBkgqXKMih4K7iI7rP5uKB6SN3Cw2YJOD8XOU5moyeZmAkiCvvXWMuGXZtRhSwe1F0fToJEWTzu5BmQcv7ZtiuKsW9ACkUk6s+1Jg6POUmIklID08izWHyDNyqRITYzH/DWnEpFAx1ftqDfqPmF7NOo0+4sclvRfzS8L4tYdtbr9YQfHoaFuP02j5ypvhL/sWSZ0E7gKMi+Bn2HRwNDwiR+In0ew67dKFNSUZCf1OA3JHKOGqcZ/4jlV6keo7+5NGbu8+Mm/MUYRiE7IZzPe/vz/1dmnThHZAzrI/cQhbSXRdkRTDQ532L7EPEs7hDqM/Q6owU9K89qWZGUizC0+gCw3jaiK07lDm50SsYUxhbuDsnYwjbFUGfRXdtg+Fst9SukEsZh30esrdHF0pam0574JXERvyVfZAXft0mHMxvZC4Zd9d4nILmifvTFeI2tJHCXFFaFEWuvl76tNaY3wgkLSMlL5768G9tq7izO+vBTnQx1WFbdy3PRqUpshZnCyJim7McWaCkk1SamlRhLsf+qByBum+SAcOunGu4Kgy0D69ZEUZnBFWcqCByqrp7t3pgpk8NsQblxOOJKTNL1cStRrZqEEICMGINwma+J38HitMVgXfkpNvTjVyOXqMXvWcUTQCVvKtQArHwZ4/zcJsd2VSgBYWw82MRL+TK0FW2GxQ0HlCMMTpp8mcs5Iu2X0gK2WHew5YaW7oq8kwYd1Z40i6Nl0Wapvh5i50+xVJp4H2GE+Qbzo9RvqCW4CXGMf+FJbzIQpLwPyet/XoMkbmfVRkFZxv78OUvOv5HsOdElAFBXXpSkYvJY63BVAqTtGbsv5A+ZfapBmmgrEW/XSB4XzrM3ABCb/BsqCHf3027wwhreo/sJJ/N6AqIf4Z3KNGJzfIrV9P1cQxQj2nWElyUNL5uW1qhPMXjdHWWdV7OCPrgRu5UiunIdAY/vd83ec3lM4WhbmPco94b7MOWQWaEHuvmf9QhUPQPfSzi5ubqcmRHH3PtRdbsj38G7pLEr7zweVd2lCdX9Rw1YksLAxQy+BxqP7auTx1S8v5LwpxDW27Z9fLl22NZYuvLzoiB3CTqv6MRQ9VzaDu02SCHTm7gABuYZNF64e5ApfvtpgJ3VWGeSlgCXieOaVuHVZOeRxYxzSa4olp3tu5sF66BZGPNa6l013LfDuEXZbYYPiyeMnqpXT5trcqUc4qzlxDu/AoPBcBcnjq/QfRoPHuZKLFL7mhJli7O0ckAobATVWV8qIubE4j3Vgq+GtuuTlzsL+r+cp6A+zAhmqgSacPkY2ZeKjCMaaJ3FipEDk5XNN+zljWSTAgb9Jl7ANlHlqa3TsA2gBzMcBYbzlX06iyjeePE6jrf0DK+dLrAxMkImTSuQ/Z4ls+DZJQS7QggOX9IgPRDuh08FCy40ZizksFKogZ0RTRZ1Zze6e5/mzuCBv8Y0p20KCYhAKvKba9ClVXUCu4EqHwhEiPt++l3Xe7Ghx4YcYFGQTA6XlWaRaxhq7sWwJK4ximlHEOAnhKjuOZnnQWfEH90jh176HY2t7XzRo7ZnwrCHK1xAC/OX4RuEFd0fZqv3BRCeMK6okCA0SgldJPpYjxgXdgaqlTKe53TqTQJuv9elYfWYf98IBqafOYF66cbS4yurY94OhAl0q3+xY7N8LxL92FlucQzVySjZ+lS/gaMC9L4Tv28RrKgiqWZhoQ6aZpU6GrmwHoYGsxiWvb/qbA3b1agjODg5bAislJaIZOKuEQM8IaB1GlGkCigEzwBP50pYfFD2TZoFWrV4F6ovpPRGdNkzKsyG/Hh5vuu2I84su0MSebo98YrFR7M7WGAmAPNGULqMma03SIGZ5PogecIKz0Zcqw6M5jJVL6ykfAZqSrnUwbAm2OaFoyvwl/vUNN9h2N0loE6nxhM0q853jPXzRW0G7hzyuC2V9sy5V3c5BN4pinCGUetotxfqVyF2MnQ/Zep5I+0YMpM+oEWUUkXkPFAhrvwQc4KkuBX8nVpWZb/XzodrPJ3NWq2U6s+CcAL2yabn1ypmctEkxSjxgBX/1wl/PW7uD+nz8hASgRh1E4u/qJGJpr3QxZ/jlmj6FaKFLluT82+Z7j9ODS+dZlaSDtB7gUbjNaDb4NqIZ96/ALQd+DAz9Hwx/Fg0nxBJxRT59MtvDHOhDeb9xvRQ/98QyYUNcde96nfvVWujXfrE7y8NnUNzFk+oMga0TAb+bGrQG16iK8UROOtmKG+s6lG8qXCWQhL1D9vua55Wsw6F57+WA6A1+4FMG0bXYmuJPXeHrRCSS/D+C5h0Bh/EtsIjXIBi0LRhqZeSZv5yXXtVsoSoUBTf6eMBNmCP2716D0niw20ni97GNm4Z2bvBttBFCytD7fwXlIZcQjpQfzkg5wc7nRaU8dsfeh9nXX0mxu1GW/8YsF3vXOjeHwdMcthtOYjXfxUMfanJfhxvVAMBjoT9yHL5TGyXLanABhSk1qAvFe5ehyD6JulHVcv0Ycmq0WoyVCVi+4LNpNTUBFDfnoRAH5QyUK84LsJIpkWwcz+CFQQnQPeBw/kfXM8/hOTAqxvmtyVijQ3vs3JYjltyxEJt3QnLqWC7VYvwrpsT13hsvWKF2hlW3IKm6QAiBTtfEK5vjZAYiWzRTxNgTCqVkEPYjCEZQrg3liOclJjWelBoenPYih0CeZM76u6x9+uXgyDCka0ZLhkeOZO3n88omNea+Mkyih3ja6vXq7bxPmwttQzrKoWO6wBRlZd7bhlrkI1x+eO/MvbcgmFZOGaCKszgmiNI5lvblRtrJWKkeSaw48D0UQy5t9sGzf2UR2tuhoqkXWGQRvgvFIBHTu7x5AP9Ybq4ED5zhNJZx9NVNJ/NXPOzrfMC4u0GhomRyolBsv5X80pWrvUEJfAjGBhmZA1YKrlkrVqPBJQHT9vC+rHVzoYNS84KfjZ6M65J+CzJ35WUQK8V8sWyegYqfoHOtAV9evZ9s2T4ehA+4L0p8sCs4g2Yz1AkpAmSR67g4TqkpzXNyIIge/ndKhyZWOyfRGv3t9hUBujayCscVbCvEbUO/r6bMe098T6I64QhBrNf2XvBnAl8SWxPK2QYPqhw8w1gZk4Ps+u+vCXeL41MuGAMt8/0uPLADmtSkD5t6vHtiXwMccG9s3qfI5htnGS7WHzYD9uPZWoRYHfqv3d6vEYc3WREa32RkVX6WuZIdy0IU5kRSbn9VyOroKVNadik4vUkyM6+vgd5aaYlLW/Y6IGrRFF7soJ8tLjrdx7yfiX8JRfq6Th7DW9xCQtMk/FzU6EHJMZwbJhAAI53WI9c8cUcefHcJfh/ykG21ULqhtnb71iiOYnvJq6vToCN9ay+kVznJ1yNaGT7WfPt75ki2DQtIbQrjzMYG0l0XWHojoWkINTXwJ9EfyP6zp3D4hYwQAsSCjk1cSZ4FriAjAMFkY5QRtwCdQHMLpNE22T1wK8OkWirrv2o57eJawB6x34jfhVKSmCDxIWaKq4cLScdMKFIhanwK+4riZv3Mu8PMI4WGyzKcGSX+UiRD0mdj8bHguy38tDSelJ7PKavHWGWTWqF2WcPbAdaH9jPZAfrWMBSj+ZNVVWFAe0Pjap5G62Ot/DuoYrWLvra3xbLhpyUEwXt0kLc6gRnlfku1ySzk/tRKvquPXIVMDUs7DK1S1TB6jfwrCOIqRNu8vgSKJKRZ259nyVUUr/vOqKkurM5UDZ4l2ZlpPeRFnvEZWgJdevm2CkqMpgENvlD8hJJmI/wdZCclc3XmPlylVRUIdvgbrQ13SRGn9Vjfa2j7YcErX5cpDM5kbQy5CSn2uGVp8TFKT1QfKEn4gweaTZowWZcPjuIf7pZHOEboqHf8i5cwh47DNDJEc0mnd0UqKoxa0vhPC9iM/RuyA1YCYXfuxzKbpSALyYFBSVQxn4P0beGpH9gvyO63PDQpH8LlE/3R17wEmmwR1AnvDpNiXbx84aXxT+Cd0qNV29O+8+esOF4Y67ZNle2YYdxkekgWFE6+Yo9MWxitMyffiXnnOg0Z8JAr7cfiStZW/P7KaFgPKeug7a2YhJ4lz1CHQi84W1hWy80GKrtOrqEKRITTZjV9IOsYLb8P1aq36AqKzOYhYLah2uNURI0pZ22NSLQ6RlLf0VDct9QFFthO/L+FSH9OSQWKT3xBoHAfgflPb4rdXzjiSp1uEyE1/HnhRV6dT1UXVMLIYI+Ax2Iy4iQ7wCN7WmM9YE/Z07H11x+lWslfhw9H6hAnHHqSN3VBIXqnC1to7odowTPlRXrySqymHoIZHl3cIU32DlL7SiVT9jLUQNkVorSyvp78KfUA/1o0iure7/XBdI3g7JCG1QEni9hoDyQWtwcjYHmGnwaMN5qyZ+WNWSovXTBZ6+9j1xDasrLnahbp9HWCbHlHD9IfY7RzZh1II4WZP0zeLSsobOb24TSB45wcep48C8DyVeRXUM5iy/V4AObwTW7sJNyQHJWg+f69DKiDy60hFWbKHaXCUByfB/6MNXmt58qKwNOkXGB0VI6cJmiKj8CL65EKyP64WcTGC9dFSAgGuv9q0leI4mRr+6TiugxRXin0OtkVeO+HoQUZChJpq/MFR63XIJNsYaHTRB2P1VP5tAsQf0n6bgHYhsCarFmCe6C1KKT0U3IZSz2ffegJUxJAyJym4Mqq77OaeYvqqKmTKl+cVZgJK5PZUiI7IPle2UHsrtc33WSjORYUrXQmbAmKg1+W20nw+h1ea2g3qigcW5a953wJo9L49WD8sKpVad9tFXpsogREX0Kr7GJuTFKZG5U2bRjCIdiF5d1CFrOn5CqXpw1NwBIx0xAe8Z8HGlmshmOqookJGI8/4sw+nRZvKuOMvlNnfKj2MXfpeUEDnnMYJkf2T5sJBpfp88yhdB0v0YgVM8rDQlUi5lfjxqcJ7UIprSuZ4ZjrOa8RFnawkLCQTEsdF5BquzBArkutL3+NsYXIm3QcvSX7b7oQSh+QDNKtPCu+hpdxPy0DMq0+ImZADcM05mF7oUFFQMOXLY49yPO8deHj6CfBr2LP7JEbBxfP6z5kW0LAwJm9tiwH3jFhtTIdSkQaOEDjh3HUWtlnrzOJtWzzPbrKnDW7jRKzNJjWa+CXQGctuFX84usazC1u3Zhdv+yUHHG3VHMPgszpyHh+3GqBJgQkPOdzKSj9B2upsbB7M3Y7TWzTlx/zgog9l4HIlT6Vhv63QqCigZsRgtnGT5qEx62zAqdN4nrl82q/EdxKb1WzF6Z8d9mtttkqlHtCddNl8V9KU9AWFqEM9gmGFJVca3jkoVI/lGzlIJblntIAlIXW+vQn2EZBPUNyR4fOAQOOu3Up1GV+gZMUaeeR1G5K4cdpajS9LP86tavS1Sht5zacZUrOhMJZMPEbm3mIUDrijz/7SgqTToM9X9dl5yxSB0fDKi2UrDVS5y1ljI+he0bv/p4IFiQIIY59tlsogDZvMkw2yORlL9bt8FpELH/MKdCEPGrAsj+9aqYacaceDvsxYKPwcQcXk0i1YZ58vK0YIbouiTEK+fT3pWco7GaSAJgJ4H6rnY4vcEGJAHs6gn4Y7uSl7YAxJ8EUulIqal5OnZRa7B8er46/YsP7qu4lqzunwq6eBa3+8tUhvqlqDo7rcIilROzh3ZGD32ht1esEgreuD8Jj+wLCEiSyEUTEw31eeYHEzlvJUrEJ0D6Tdy9QUd8grqzovEPjlHWjHXJAl1p0oj67it6axzzREi+PL2fTckuHUUp9HbJvnbneaI0tTdLQUGHeuxJEG23+5SlWqWEd+0d6S+Wp36ETJl7L6g5cerLWSUPH1RBbf+UzLib40lhv+Bj28Y6PLmPdzVKUmOtBDSyQlzc7VEpbAOrpzXOKCjIiKNSwWu1fPv8IqbG+HJyHjT73DwM0CB3cbbGioV+5JBvgXMApZtZ9CGT9JYxjXxVCEAQpZScqciCz9SFRPCqDqXq0gOnicOKaAgSsrnrxLblNugKwY7jptDISlT7FHfGuRCPWS6chuRQG3ipB+VcF3xmja4C4KCK4A2fn2xqdIAJ6C2/05UzUrZw3AxMyCSr7hc6nNR+s1gYW4/SXJ5lAqmkrVBHX48B2zn6k8m7ThMBZSgEerhNzdouVbY4IW7hV/qT8INj9fHo4lWwf+bVQ4eC8q9gGJ+qShg/4nIywyucz748ZWApXVpcDOX10zYTlNNpdzT3vx/tS+1DDYaOpvF2bStnqYIRS2PoM4meDs3OaRWPP9fRXDvY3LzcoKoCGbWSWyh0pxMDZBiCl1PjgJYCHmAxu/PQ1DoP19jqX7j4Spq0LAViPWrWWbEzwUwcEH9NWgBhD2gMoHxxLjKuTbm6IRIs0VQW7py/7El0HRyhN/8TnIbm/PYufMm/7ngEAGz92I4H7nfAxP8JycsGLILyqIoqYfsJE+zM40c9XqQSHtURgWqCCn/Moc2limJB+yhLDYOTanz2HEgr0QzwPzgguSFcydQ3QMGxNO6tWS5D+4C4lAwzzK8brQMsbpHKVOCis33Hm0Ag14hr0ACDjK9p4Z62PKjx/hKYRAZ0qpTUk7xi7sK3ntkcCJONsyDPQ/+IhcrJX2pJ/jpYiThHKP4vqPWyUwwo92w2N4ke5QUnYCAAsdvP2qoQmECS32pp3EofOxM4sX5C70/KaQPf5Xe3HAtwi7cPRbHkJyPB80K/rYKHJ75zGTerW9pp5wRnfyO8LngPqlc6FQ9O6HSSovt4AnSppewkViH+10NJfIE2jt4C1f0p4LCKFPhBEvFXpVyYfQvpy5cCSPoo2pP6QmxuJruFX5/cKuY8hRgnabvwdRdjxbLXaEoWcZXhxWkIWa2NOm4mEy9AaKFRvP90qEZfGuxfcRchEli9PtkdPUD7X0Zd1TqndHxqeTvMt+evGhECa2MxrBxPq9VEM6Xmmn8Cf3XQsQ0YPxtNBFkkQW4bMcrcPJRDG2RidNrXnMsVVEszz5foWSrswtJetjP1H4TOr4r9F1m3rv6sdiH0atJCQ4P28JILAXhGH6jg4UgY2CtdLCoTF4Kh8ai86eHtuxTA/7Ywmb5wMrUEzONROc3BbckPxuFTZeqUaPmnszBPku/ASZAvDC2YS6Xyin5kCVViCVrKgBQUFpctvBjeFOLaK/GjF2tpI5QGu9kiYMNiQNBh6m0EIsZ9VZp+orgh37Ks6uxryz/Kzq72D0C7kM4okyfa6RRQufc9+z/xhxs1au2BveK5QGJwiao6zrf3WpV1GpTWhMbDvuuae2ptYn6//GdT4xid50HImZaD2+Em0DLldW0qENB5BZyhRq1zzqv79p4q2odDdK48A31rDAaDf2BnEESAMUsJ4GIJ9kYJyHTlTmooolpBEDuxAfsWGgRUbGNLejevIEaYeCxDVP8TjEvSNvjErIr9SleJ1+l9su4eiURCFmkVnmZIBKAISRqjY4uUP5xYCYAnG0qKPphysBk6Gx1jbJ9RDZQFp9VwuU1mW551R+E0I2XQHP5jB1lbEvuZ/NrdT1LER/vcVFiBQ4uVURwph7Dfw2U1NK7EQk9ErxQXmp93/r0tZ0z1qhBVhTwR9FoQ4VBcQ4+uU5Q9EKV/LjcI6v0JSy86QlsAqrhOxECKncFmiJAOgNUDJ7nGvxM50f5swMZYvVdsSxiEGIde2m72JumtOlv87eAN/tRNKsnem4vG67PYohUdRTqbbjZjYKc1cHg68olTmSyxcj+yRifw2GzKraOyeRIS6zVZFLG0slEtePPEWNtkryAhn4H/qYliP0nJ0dxn4HOyP06qjPz9iOF2ij1I7/C2ko9YucKTDH7iCOEo+z72dn4OTlXOp6FgvJJlObxTTz9oo0WmqTwR57s8LCiivTs/LTUzyx/pO5kUuu5ToVoPZvbhWeJr+da62UAFp6emeFYU/smNlcu+OZMX/euDzF4SvfHP669Q/z0nmOq38uUIZ4B9ajbmec2nC2WIjL1Fn9Xa62MPYVh4YQJb69nGRr0+lYFcWIlc92ClFJJxvjodu1GIAj9Izd8ci27908rAId6xBwrc/VVBQLetP9cp4gNCIpD/kJRckLS+GUQqEOMRCIDsZNIaXkS0q1vGWqgOq3JyBDemiU5uZgpwrBn8R1zZdW30pMSjebC9G5W1v5Li2CljmnT/8ZOb2DO+hinow4V8cKrE5bEvtva/Uk7V3sWsqVjz0ZeTBkeyfpfh2UcOD0EErcM5F8ebdxrrXlum3APSfFET7N8eDibm5dO+yrrXZzfa/fk9eZ1lkj2X1D90Xb6WjDNGF+VvXUU1hP1GacqULudSLzXnQluy92GIF6pruKzNWKuGyS6pA4uVF7zR3da2JxqQdjG9K+o+3QOAn+hSlcBNkupwpkSORVOYzveKt3HxxR5ZXz4CjqMCA5bLYqK5foXOD4NNfA2vpctriArsbHgGOG0b+CLfntWMNlJP7CW4shj5H9DSMVnATsADb6N1/USHT6ja8L1Grs4GYTlQ/D/ggkfiDp7u7SzOTv0lg7pEJTmOtX0fHgLbn0i1skfGJ4sgUdaDP85VOZmQmS8+8w+3+kdtGvuZnpEgA56KwB45sUtWElBAJAK4SjNtH+7oQToLuIViv9pZLY+ndy5lPlovLGexBHVSIkI2aR5q/bzGc5x5/reVGea039OYBiXnKNprlER2lhcgABdnpmUwKBwUwNMCavHGVLMvcy22gUu35/cFkwpGeezPCqie1HIludtedKqf/7Ft5pD131o9SFisPzIbDhJjffD81kF/1fk6lSm3aRMxqbeBOP8Up7wMyydLdNiANPeeD3u4OoPNoQwGMNqpyDGXz85S7wCI7xiFOhDWtMchf26AC5Eiz5earz4ntySmsi5dQGS+A9vdttb3UqZXFmYzRBNufYzk+6mVqwv/YJl1NC4g1i3nJKSR9JLvQRYN1XpuwG2gAmThCpHqAfFzkRoTZ0QWjGaCl53oVH4mhE7OoPusXMSTlZbCtis50Yt8Y6TITqfPmIk0TWKimMsPIxGLNcpsuIIZw2UI0MjBtx/X1v5PCK0Rku9c7vHb3DD0/ZI4IG75Y98JPLihWzTpjzr1DZxh37ZmR0djEGiXBggWfm6oSDbsCDNzRqEDsRAnoqVAWoNmfIuVK5+1uKLEbSqH8eboicS2h0hr1wnr5DlHvaJbEPj8VRgS9YmfFSiJh8nCec2iYuFfmWb3aMLecb2/crTQwlafJsARS7BklYBLFfJNHZdduXFffi0ifYzmkT87zu7KqXqWKjWZDpb5SKOxKM2BQ9Cxt/w1h5KHoINsezXZjhDEI99YBxijt8CQq3Ga3j4vSUFF4sRO8lBtmuqH4xY74IY8vd7Fe2e5nevw9mUTcLdO2/gLsnt6fzBcU2wvcVPeJyaFwp2lLX2kCSDixnA6TGFxvOg1nW1KcqIz4B1L3heNGrNzO+ELHdNDQHlHViOndE8cSMmATyvQJmd6/01t8ub00e+DEPREjXLCixxKJZ1I1MozZnSVVdsfQaS3mlg37qWbNjAq/WyMhLwJImkLUOAswuHBZcTBsEjSZYe+cORatr3GsmdQdb3cyyak+xw7SOozHnQDZb/PyKp5r4YT15StruFpFEEG9jJZ/eNFSjV/481VrzxkB/IF6KBAtsHCvw/6Lb297883wUTMlxoEQQhlygQBQBv+NMhjfh5D6gB/EtLSQ6V995fbeVY55GNJIXHx6djEsxQIqiuoQxXrTc663HQ/Id3JhOlGI2eEPiKDqOZPetkcuVb4d/YcdbNQAGYfossrrBsxS78Qe2KxWfZubbUkRW2N2mzlG+8OYQFVtuOxFSQrZtm88jGqtZE+P4Izpr8coggjz36IOYALOLWqTdf6k+yFdzAekAzatL0hJl0UKavCc86xXC6ZmQmgN4+VcefKylzrnZPLz7Uv2E9SjtB/WcArtZVc2gMyM7SQc0//L/3IxEj9AcCIF5RyKJepFFLkUA15XwrLQvDHMFP0BtYyCiSlDSsvLJ5zdYcdOrzPOsLNDrW+8/VfYeQeAARIv5qip2g0DMWeLU1j2x8pxJOK63vurGwdtQAjYZPx8GHGOcOIVgsIeFpcvu536wFsrFMNJ8cun+UOOcwlAMCptNu7YSo36pL9iWF1zBhmkB8wCY+CKu72I9smv1NGGKzCX1hKl15x1Y1lUSEwH4yKAtEQNpM9+vRuiF3kx6vkH4y92v1fz0KmOZbJ7JOAO5vvACmS6cWS7RQ8d9XdP9K301E4QvDIQz8fNjVK+nRLC19CZ/37rtUg8jqCx/9R1gc7MvzDDbeLnEteW+IY6VWjaUH6izHMeqYX8hw2xZItPkBskL4kgzrjN8S35wj4Qe7bs2KwAlMkVMzNSPYShDWw+LDS2jA3E91TccALLjXbZgmaRev3oQ9sQ4HzMM6Nam4Uw/3VmyL5UTQBQndAyQPnfposE5P2B85Z5mF7H1zvdy7R6xYBJxpRzp9qknR9s+PJ+1clOw6RLqZeby3nln56HUL4nDtOMon/PLinptUXSWrLC12fJIkkOhIBn3CI0bkWVFUqf+i/V+ZWgB7AgRIn8OY8SDo/+5BUpqSPsPzphRcP0toHS0ktytcpqZ8jwsmM7KXQ4l+I++uJ+dMrmA5YyqB5KSWVh8eEL4LjQeidUlXyf2BS10dds9drsGyWCJkWz6SoKk0jm5I/Hm4ooE4+tvRM0TWmrVbqu3KhkfMjk5PORYtpWNtzA6QJUr0JVTAu3VAUi6Ia/yAsHAAcVyNTmxCvhI1J+cpN2B/lSH9NaWP3oCRLZptvqZFBHVddUkaYLuumPJ6wdDk1NOTqBTKxMYpV3No4SSmAhpnLqG3E3RDrsHbfgGMOKFuB7+PbWTjo1V21CG7Kq4dTPjgzEuTdIud+la3b4jokbuELnD+CntOP9XKlioAxvT3oAa8TcduT3sgkp0FebU9yNWzjHIDJ2ygWXPbgBLih6xCC7PPXtOSh1kki7oFQYHFZdttfoFwC/JG3g3tIlIs7XC1J2qSGGDHq3cFsGDKwrcA6IL5afHQY8UCK81+fV6wlL+sgk1K1i8abFIJkSKJFqGZvwSYPsKAzP8IQ5Yw5lLBU9+wGNuXhiRQk8fLNa58W679H1hukam/qsXDoSLkjJvy1dxWOlEHmu38GYvv7/XOR7NGRxtGwaWWjNZYS5tDiPbzuUqoK+Fo2WAOBnM6IfK4UnuVI3fm4FHKv/FZ64TPcRAQUyvXxEqTuW32GrS9TcpAxWVSaHKUvMbb7aWyudExywyyoMenOw9NmT5GtYgt7PKwPyokNCBj9EBSo9hU2zs42bi+rmR5M1+6Iz7wXCj9udR3rpSHgMvDbEesXcup76Ksoku45AARWE9YtCx9ETzMWC9sbBhF7fg/v98lzB4l7LqfDFoG4NBabXfI1DmPtxsYw7XYVw/xaaNNBOOUGuhVh+SxsZOfL5FRg9dZ/rWsjh3PLgS8EN70qITLMfF6RoZQ+PRpTv5+OzhyKv+EJ4xsqscrfqxSxsVv6UBPilH31RgzmKifKv4gVS8J/F1QrESTf3lphJy9BgRYqAlSboUXiiHL9azNYG5gX2p7xXfkKHO+/SUkZWDSD3U8swLSAeqUkHaoiT+4hnpyQ6d/0FePILgrHNW+7r+gtqMyrDu9Bq+IwnfJDw+oNbxIgY/PyMoLRkKHX7k4mYMIY2iNDppo8de+6p8g+dci/Da69iY2gsS6wfV9DzfUljRgLWQSJCVr202QPts1UjnhrLI7gJPlyD7BKxluuOrpH5UHKBZH/HFv8dcnrL4fZxV5WNcXnAhxBUCCbuh8PQJxcTYx9WZbyxpmQVnMqOWWHDPzQ9DRB+ldCa1dEWDVWShPJmRg/cZZ9NXSYXSEoA=';

    let W = 0, H = 0;
    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Parallax offset (mouse driven)
    let px = 0, py = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', e => {
        tx = (e.clientX / window.innerWidth  - 0.5) * 18;
        ty = (e.clientY / window.innerHeight - 0.5) * 10;
    });

    // Pixel scanline offset (scroll down for animation feel)
    let scanY = 0;

    // Pixelation level - starts chunky then smooths slightly on load
    let pixelSize = 6;
    let pixelTarget = 4;
    let loaded = false;

    img.onload = () => { loaded = true; };

    function drawPixelBg() {
        if(!loaded) {
            ctx.fillStyle = '#0d0d1a';
            ctx.fillRect(0, 0, W, H);
            return;
        }
        // Lerp parallax
        px += (tx - px) * 0.04;
        py += (ty - py) * 0.04;

        // Smooth pixelation reveal
        if(pixelSize > pixelTarget) pixelSize -= 0.015;

        const ps = Math.max(pixelTarget, Math.round(pixelSize));

        // Draw pixelated image
        // Step 1: draw small
        const smallW = Math.ceil(W / ps);
        const smallH = Math.ceil(H / ps);
        
        // Off-screen canvas for pixel effect
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        
        // Draw the image scaled to cover entire canvas with parallax offset
        const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight) * 1.08;
        const sw = img.naturalWidth * scale;
        const sh = img.naturalHeight * scale;
        const sx = (W - sw) / 2 + px;
        const sy = (H - sh) / 2 + py;

        // Draw tiny then scale up for pixel effect
        const offscreen = document.createElement('canvas');
        offscreen.width  = smallW;
        offscreen.height = smallH;
        const off = offscreen.getContext('2d');
        off.imageSmoothingEnabled = false;
        off.drawImage(img, sx/ps, sy/ps, sw/ps, sh/ps);
        
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(offscreen, 0, 0, W, H);
        ctx.restore();

        // Scanline overlay
        ctx.save();
        scanY = (scanY + 0.5) % H;
        for(let y = 0; y < H; y += ps*2) {
            ctx.globalAlpha = 0.08;
            ctx.fillStyle = '#000';
            ctx.fillRect(0, y, W, ps);
        }
        // Moving bright scanline
        ctx.globalAlpha = 0.07;
        ctx.fillStyle = 'rgba(255,200,220,1)';
        ctx.fillRect(0, (scanY % H), W, 2);
        ctx.restore();

        // Color grading — warm night purple-blue tint
        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.fillStyle = '#1a0033';
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
    }

    // Animation loop
    function loop() {
        drawPixelBg();
        requestAnimationFrame(loop);
    }
    loop();

    // ── SPAWN FIREFLIES ──────────────────────────────────────
    const ffContainer = document.getElementById('px-fireflies');
    for(let i = 0; i < 18; i++) {
        const ff = document.createElement('div');
        ff.className = 'px-firefly';
        const x = Math.random() * 100;
        const y = 20 + Math.random() * 70;
        ff.style.left = x + '%';
        ff.style.top  = y + '%';
        const dur = 3 + Math.random() * 5;
        const delay = Math.random() * -8;
        ff.style.setProperty('--dx1', (Math.random()*60-30)+'px');
        ff.style.setProperty('--dy1', (Math.random()*40-20)+'px');
        ff.style.setProperty('--dx2', (Math.random()*80-40)+'px');
        ff.style.setProperty('--dy2', (Math.random()*60-30)+'px');
        ff.style.setProperty('--dx3', (Math.random()*40-20)+'px');
        ff.style.setProperty('--dy3', (Math.random()*40-20)+'px');
        ff.style.animationDuration = dur + 's';
        ff.style.animationDelay   = delay + 's';
        // Pixel colors: warm yellow, pink, teal
        const colors = ['#fffde0','#ffb3d1','#80ffe8','#ffd700'];
        const c = colors[Math.floor(Math.random()*colors.length)];
        ff.style.background = c;
        ff.style.boxShadow = `0 0 6px 2px ${c}88`;
        ffContainer.appendChild(ff);
    }

    // ── SPAWN LANTERNS ───────────────────────────────────────
    const lnContainer = document.getElementById('px-lanterns');
    const lanternColors = ['#ff6020','#ff3060','#ff9900','#cc44ff'];
    for(let i = 0; i < 5; i++) {
        const ln = document.createElement('div');
        ln.className = 'px-lantern';
        ln.style.left = (8 + i * 20 + Math.random()*8) + '%';
        ln.style.top  = (5 + Math.random() * 20) + '%';
        const c = lanternColors[i % lanternColors.length];
        ln.style.background = c;
        ln.style.animationDuration = (3 + Math.random()*3) + 's';
        ln.style.animationDelay    = (-Math.random()*4) + 's';
        // Glow
        ln.style.boxShadow = `0 0 0 2px ${c}, 0 0 16px 4px ${c}66`;
        lnContainer.appendChild(ln);
    }

    // ── SPAWN PIXEL STARS ────────────────────────────────────
    const stContainer = document.getElementById('px-stars');
    for(let i = 0; i < 40; i++) {
        const st = document.createElement('div');
        st.className = 'px-star';
        st.style.left = Math.random()*100 + '%';
        st.style.top  = Math.random()*55 + '%';
        st.style.animationDuration = (1.5 + Math.random()*3) + 's';
        st.style.animationDelay    = (-Math.random()*4) + 's';
        const sz = Math.random() < 0.3 ? 3 : 2;
        st.style.width = st.style.height = sz + 'px';
        // Occasional pink/teal stars
        if(Math.random() < 0.2) st.style.background = '#ff6aa7';
        else if(Math.random() < 0.15) st.style.background = '#80ffe8';
        stContainer.appendChild(st);
    }
})();

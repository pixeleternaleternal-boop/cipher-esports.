const fs=require('fs');const path=require('path');
const root=__dirname;let failures=0;
function check(name,ok){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failures++}
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const files=['components/intro/engine.ts','components/intro/useIntroLifecycle.ts','components/intro/LogoConstruction.tsx','components/intro/CinematicPulse.ts','components/intro/PageMorph.ts','components/intro/performance.ts','start.bat','public/cipher-mark.png'];
for(const f of files)check(`exists ${f}`,fs.existsSync(path.join(root,f)));
const shell=read('components/Shell.tsx'),life=read('components/intro/useIntroLifecycle.ts'),engine=read('components/intro/engine.ts'),logo=read('components/intro/LogoConstruction.tsx'),page=read('app/page.tsx');
check('V10 component mounted',shell.includes('<LogoConstruction/>'));
check('five scene timeline', ['void','construct','pulse','morph','reveal'].every(s=>engine.includes(`scene:'${s}'`)));
check('refresh playback no session gate',!life.includes('sessionStorage'));
check('Escape to skip',life.includes("event.key==='Escape'"));
check('replay event wired',life.includes('cipher:replay-intro'));
check('reduced motion bypass',life.includes('prefers-reduced-motion'));
check('cleanup cancels animations',engine.includes('cancelAnimationFrame')&&engine.includes('a.cancel()'));
check('home has real DOM targets',page.includes('data-decrypt-target="title"')&&page.includes('data-decrypt-target="logo"'));
check('morph renderer integrated',logo.includes('drawPageMorph('));
check('pulse renderer integrated',logo.includes('drawCinematicPulse('));
check('no progress bar in V10',!logo.includes('progress-bar')&&!logo.includes('reality-progress'));
check('launcher starts dev server',read('start.bat').includes('npm.cmd run dev'));
try{const postcss=require('postcss');postcss.parse(read('app/style.css'));check('CSS parses',true)}catch(e){check('CSS parses',false);console.error(e.message)}
process.exitCode=failures?1:0;

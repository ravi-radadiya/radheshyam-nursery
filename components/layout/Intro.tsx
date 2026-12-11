import Image from "next/image";

// First-visit splash: the logo grows in on white, holds, then flies into the header logo's
// place while the white fades away. It plays once per browser session (sessionStorage) and never for
// people who ask for reduced motion. Add ?intro=splash to any URL to see it again.
//
// The script runs in <head>, before the page paints, so the page never flashes before the splash and
// nothing waits for React. It sets data-intro="splash" | "splash-out" and data-intro-ready on <html>;
// the splash:, splash-out: and splash-ready: variants in globals.css style each state.
//
// Timeline, from the moment the logo image is ready: grow in 0.7s, hold 0.5s, then fly 0.8s.
// If anything goes wrong, a failsafe clears the splash at 7s.
export const introScript = `(function(){try{
var d=document.documentElement,force=/[?&]intro=splash(&|$)/.test(location.search);
if(!force&&(sessionStorage.getItem("intro-shown")||matchMedia("(prefers-reduced-motion: reduce)").matches))return;
sessionStorage.setItem("intro-shown","1");
d.setAttribute("data-intro","splash");
var ended=false;
function end(){if(ended)return;ended=true;d.removeAttribute("data-intro");d.removeAttribute("data-intro-ready");
["--intro-x","--intro-y","--intro-s"].forEach(function(p){d.style.removeProperty(p)});}
function fly(){if(ended)return;
var m=document.getElementById("intro-mark"),l=document.querySelector("[data-header-logo]");
if(m&&l){var a=m.getBoundingClientRect(),b=l.getBoundingClientRect();
if(a.width&&b.width){d.style.setProperty("--intro-x",(b.left+b.width/2-a.left-a.width/2)+"px");
d.style.setProperty("--intro-y",(b.top+b.height/2-a.top-a.height/2)+"px");
d.style.setProperty("--intro-s",String(b.width/a.width));}}
d.setAttribute("data-intro","splash-out");setTimeout(end,850);}
function ready(){if(d.hasAttribute("data-intro-ready"))return;d.setAttribute("data-intro-ready","");setTimeout(fly,1200);}
function start(){var i=document.querySelector("#intro-mark img");
if(!i||i.complete)ready();else{i.addEventListener("load",ready);i.addEventListener("error",ready);setTimeout(ready,2500);}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
setTimeout(end,7000);
}catch(e){}})();`;

/** The splash overlay. Hidden unless the script above has switched it on. */
export function Intro() {
  return (
    <div
      aria-hidden="true"
      className="hidden splash:fixed splash:inset-0 splash:z-60 splash:grid splash:place-items-center splash-out:pointer-events-none"
    >
      <div className="absolute inset-0 bg-white transition-opacity delay-300 duration-450 ease-[ease] splash-out:opacity-0" />
      <div
        id="intro-mark"
        className="relative opacity-0 transition-transform duration-800 ease-[cubic-bezier(0.65,0,0.25,1)] splash-ready:animate-intro-in splash-ready:opacity-100 splash-out:translate-x-(--intro-x) splash-out:translate-y-(--intro-y) splash-out:scale-(--intro-s)"
      >
        <Image
          src="/images/logo.png"
          alt=""
          width={1600}
          height={612}
          preload
          // Keep in step with the header logo's sizes (components/layout/header/HeaderLogo.tsx):
          // one file serves both.
          sizes="(max-width: 580px) 76vw, 440px"
          className="block h-auto w-[min(76vw,440px)]"
        />
      </div>
    </div>
  );
}

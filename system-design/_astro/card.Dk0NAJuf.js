import{i as h,a as y,g as m,L as b,t as q}from"./learn.CHsvMHm0.js";const v=t=>`${t} day${t===1?"":"s"}`,l=document.querySelector('.topbar a[href$="/system-design/review"]').href.replace(/\/review$/,""),k=t=>fetch(`${l}/review/${t}.json`).then(s=>s.ok?s.json():[],()=>[]),f={near:"The same idea in a new case.",far:"The same idea in a different world."};function w(t){const s=t?.hist.at(-1);if(!s)return"";if(t.mis)return"Last time you were sure of this one, and it was wrong.";const e=q()-s.d;return`${e===0?"Earlier today":e===1?"Yesterday":`${e} days ago`} you ${s.ok?"had it":"missed it"}.`}function S(t,s){const e=document.createElement("li");e.className="rc-item",e.innerHTML=`
    <p class="rc-kind"></p>
    <p class="rc-q"></p>
    <p class="rv-from"><span class="rv-count"></span>From <a></a>. <span class="rv-last"></span></p>
    <div class="rc-conf" role="group" aria-label="How sure are you, from 1 to 5?">
      <span class="rc-conf-label">Answer it in your head. How sure are you?</span>
      <span class="rc-scale">
        <span>Guessing</span>
        ${[1,2,3,4,5].map(a=>`<button type="button" data-c="${a}" aria-label="${a} out of 5, then show the answer">${a}</button>`).join("")}
        <span>Certain</span>
      </span>
    </div>
    <div class="rc-a" hidden></div>
    <div class="rc-score" hidden>
      <span>Did you have it?</span>
      <button type="button" data-ok="true">I had it</button>
      <button type="button" data-ok="false">I missed it</button>
      <span class="rc-next" role="status"></span>
    </div>`;const n=a=>a.replaceAll('href="/',`href="${l}/`);e.querySelector(".rc-q").innerHTML=n(t.q),e.querySelector(".rc-a").innerHTML=n(t.a),e.querySelector(".rc-kind").textContent=f[t.kind]??"",e.querySelector(".rc-kind").hidden=!f[t.kind];const o=e.querySelector(".rv-from");o.querySelector("a").href=`${l}/concepts/${t.lesson}`,o.querySelector("a").textContent=t.nav,o.querySelector(".rv-last").textContent=w(s.items[h(t.lesson,t.id)]);let d=null;const c=[...e.querySelectorAll(".rc-conf button")],i=[...e.querySelectorAll(".rc-score button")];for(const a of c)a.addEventListener("click",()=>{d=Number(a.dataset.c);for(const r of c)r.dataset.state=r===a?"on":"";e.querySelector(".rc-a").hidden=!1,e.querySelector(".rc-score").hidden=!1,y(e.querySelector(".rc-a"))});for(const a of i)a.addEventListener("click",()=>{const r=a.dataset.ok==="true",u=m(t.lesson,t.id,{ok:r,conf:d});e.dataset.graded=a.dataset.ok,e.querySelector(".rc-next").textContent=u.mis&&!r?"You were sure, and it was wrong. Read that lesson again. The question comes back tomorrow.":`It comes back in ${v(b[Math.max(u.n,0)])}.`;for(const p of[...c,...i])p.disabled=!0;e.dispatchEvent(new Event("graded"))});return e}export{S as c,v as d,l as h,k as q};

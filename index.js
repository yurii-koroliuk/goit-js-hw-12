import{a as E,S as w,i}from"./assets/vendor-DA0uMjGz.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();async function f(r,o=1){const s="https://pixabay.com",a="52332038-e4c0548d3264099870d60baa2",e="/api/",t={key:a,q:r,image_type:"photo",orientation:"horizontal",safesearch:"true",page:o,per_page:15};try{const n=await E.get(`${s}${e}`,{params:t});if(!n.data||typeof n.data!="object")throw new Error("Invalid response structure");return n.data}catch(n){throw console.error("API Error:",n),n}}const l={galleryList:document.querySelector(".gallery"),loader:document.querySelector(".loader"),loadMoreBtnEl:document.querySelector(".load-more")},y=new w(".gallery a",{captionsData:"alt",captionDelay:250});function m(r){return r.map(({webformatURL:o,largeImageURL:s,tags:a,likes:e,views:t,comments:n,downloads:L})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${s}">
          <img class="gallery-image" src="${o}" alt="${a}" />
          <div class="info">
            <div class="info-item">
              <span class="info-label">Likes</span>
              <span class="info-value">${e}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Views</span>
              <span class="info-value">${t}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Comments</span>
              <span class="info-value">${n}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Downloads</span>
              <span class="info-value">${L}</span>
            </div>
          </div>
        </a>
      </li>`).join("")}function b(r){l.galleryList.innerHTML=m(r),y.refresh()}function P(r){l.galleryList.insertAdjacentHTML("beforeend",m(r)),y.refresh()}function S(){l.galleryList.innerHTML=""}function g(){l.loader.classList.remove("is-hidden")}function h(){l.loader.classList.add("is-hidden")}function M(){l.loadMoreBtnEl.classList.remove("is-hidden")}function p(){l.loadMoreBtnEl.classList.add("is-hidden")}const d=document.querySelector(".form"),A=document.querySelector(".load-more");let u="",c=1;const v=15;d.addEventListener("submit",q);A.addEventListener("click",B);async function q(r){r.preventDefault();const o=r.currentTarget.elements["search-text"].value.trim();if(!o){i.warning({title:"Warning",message:"please enter a search query"}),d.reset();return}u=o,c=1,S(),p(),g();try{const s=await f(u,c);if(!s||!s.hits||!Array.isArray(s.hits)){i.error({title:"Error",message:"Invalide response from server. Please try again."});return}const a=s.hits,e=s.totalHits||0;if(a.length===0){i.error({title:"Error",message:"❌ Sorry, there are no images matching your search query. Please try again!"});return}b(a);const t=Math.ceil(e/v);c<t?M():i.info({title:"End of results",message:"We're sorry, but you've reached the end of search results."})}catch(s){console.error("Error fetching images:",s),i.error({title:"Error",message:"Something went wrong. Please try again later."})}finally{h(),d.reset()}}async function B(){c+=1,g();try{const r=await f(u,c);if(!r||!r.hits||!Array.isArray(r.hits)){i.error({title:"Error",message:"Invalid response from server. Please try again"});return}const o=r.hits,s=r.totalHits||0;P(o);const a=document.querySelector(".gallery-item");if(a){const t=a.getBoundingClientRect().height;window.scrollBy({top:t*2,behavior:"smooth"})}const e=Math.ceil(s/v);c>=e&&(p(),i.info({title:"End of results",message:"We're sorry, but you've reached the end of search results."}))}catch(r){console.error("Error fetching more images:",r),i.error({title:"Error",message:"Something went wrong. Please try again later."})}finally{h()}}
//# sourceMappingURL=index.js.map

var e=document.querySelector(".gallery"),t=document.querySelector("#largeImg");e.addEventListener("click",function(r){var a=r.target.closest("a");if(a){r.preventDefault(),t.src=a.href;var c=a.querySelector("img");t.alt=c.alt;var l=e.querySelector(".active");l&&l.classList.remove("active"),a.classList.add("active")}});
//# sourceMappingURL=index.8c382bfb.js.map

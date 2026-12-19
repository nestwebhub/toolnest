(function(){
  "use strict";
  var toggle=document.querySelector(".nav-toggle"),nav=document.querySelector("nav.main");
  if(toggle&&nav){toggle.addEventListener("click",function(){var o=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",o?"true":"false");});}
  var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  // Social share buttons: build share URLs from the current page URL at click time.
  document.querySelectorAll("[data-share]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var url=encodeURIComponent(window.location.href);
      var title=encodeURIComponent(document.title);
      var net=btn.getAttribute("data-share"),href="";
      if(net==="pinterest")href="https://pinterest.com/pin/create/button/?url="+url+"&description="+title;
      else if(net==="facebook")href="https://www.facebook.com/sharer/sharer.php?u="+url;
      else if(net==="x")href="https://twitter.com/intent/tweet?url="+url+"&text="+title;
      else if(net==="whatsapp")href="https://wa.me/?text="+title+"%20"+url;
      if(href)window.open(href,"_blank","noopener,width=640,height=560");
    });
  });
  window.ToolNest={
    copyText:function(text,btn){
      function done(){if(btn){var old=btn.textContent;btn.textContent="Copied!";setTimeout(function(){btn.textContent=old;},1600);}}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){});}
      else{var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done();}catch(e){}document.body.removeChild(ta);}
    },
    fmt:function(n,d){return Number(n).toLocaleString(undefined,{minimumFractionDigits:d||0,maximumFractionDigits:(d===undefined?2:d)});}
  };
})();

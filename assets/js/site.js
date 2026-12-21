// Small helpers: mobile menu and picture viewer. No tracking, no outside scripts.
(function(){
  var b=document.querySelector('.menu-btn'), n=document.querySelector('.nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
  document.querySelectorAll('.gallery img').forEach(function(img){
    img.addEventListener('click',function(){
      var cap=img.closest('figure').querySelector('figcaption');
      var d=document.createElement('div'); d.className='lb'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
      d.innerHTML='<button type="button" aria-label="Close">Close</button><div><img alt=""><p></p></div>';
      d.querySelector('img').src=img.src; d.querySelector('img').alt=img.alt;
      d.querySelector('p').textContent=cap?cap.textContent:'';
      function close(){d.remove();document.removeEventListener('keydown',k);}
      function k(e){if(e.key==='Escape')close();}
      d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='BUTTON')close();});
      document.addEventListener('keydown',k); document.body.appendChild(d); d.querySelector('button').focus();
    });
  });
})();

// Tabs, active product scrolled into view, picture viewer. No tracking, no outside scripts.
(function(){
  document.querySelectorAll('[data-tabs]').forEach(function(box){
    var btns = box.querySelectorAll('[role="tab"]'), panels = box.querySelectorAll('[role="tabpanel"]');
    function show(id, focus){
      var found = false;
      btns.forEach(function(b){ var on = b.dataset.tab === id; if(on) found = true; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; if(on && focus) b.focus(); });
      if(!found) return false;
      panels.forEach(function(p){ p.hidden = p.dataset.panel !== id; });
      return true;
    }
    btns.forEach(function(b, i){
      b.addEventListener('click', function(){ show(b.dataset.tab); try{ history.replaceState(null, '', '#' + b.dataset.tab); }catch(e){} });
      b.addEventListener('keydown', function(e){
        var k = e.key, j = i;
        if(k === 'ArrowRight') j = (i + 1) % btns.length; else if(k === 'ArrowLeft') j = (i - 1 + btns.length) % btns.length; else return;
        e.preventDefault(); show(btns[j].dataset.tab, true);
      });
    });
    var h = (location.hash || '').slice(1); if(h) show(h);
  });
  window.addEventListener('hashchange', function(){
    var h = (location.hash || '').slice(1);
    document.querySelectorAll('[data-tabs] [role="tab"][data-tab="' + h + '"]').forEach(function(b){ b.click(); b.scrollIntoView({block:'nearest'}); });
  });
  var on = document.querySelector('.rail a.on'); if(on){ var r = on.parentNode; r.scrollLeft = on.offsetLeft - r.clientWidth / 2 + on.clientWidth / 2; }
  document.querySelectorAll('.gallery img').forEach(function(img){
    img.addEventListener('click', function(){
      var cap = img.closest('figure').querySelector('figcaption');
      var d = document.createElement('div'); d.className = 'lb'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
      d.innerHTML = '<button type="button">Close</button><div><img alt=""><p></p></div>';
      d.querySelector('img').src = img.src; d.querySelector('img').alt = img.alt; d.querySelector('p').textContent = cap ? cap.textContent : '';
      function close(){ d.remove(); document.removeEventListener('keydown', k); }
      function k(e){ if(e.key === 'Escape') close(); }
      d.addEventListener('click', function(e){ if(e.target === d || e.target.tagName === 'BUTTON') close(); });
      document.addEventListener('keydown', k); document.body.appendChild(d); d.querySelector('button').focus();
    });
  });
})();

var WORD = 'emptyhands';

(function(){
  if (sessionStorage.getItem('oeh') === 'in') return;
  var wrap = document.createElement('div');
  wrap.style.cssText = 'position:fixed;inset:0;background:#0b0b0b;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;font-family:"Space Mono",monospace';
  wrap.innerHTML =
    '<div style="max-width:340px;text-align:center;color:#f4f0e6">' +
      '<div style="letter-spacing:.3em;font-size:9px;color:#d32b1f;margin-bottom:16px">THE ORDER OF THE EMPTY HANDS</div>' +
      '<h1 style="font-family:Anton,Impact,sans-serif;font-size:28px;line-height:.95;text-transform:uppercase;margin-bottom:12px">You need the word.</h1>' +
      '<p style="font-size:11px;color:#8a8279;line-height:1.7;margin-bottom:18px">A brother gives it to you. If nobody has, ask one.</p>' +
      '<input id="w" placeholder="the word" autocomplete="off" style="width:100%;padding:13px;background:#000;border:1px solid #2a2724;color:#f4f0e6;font-family:inherit;text-align:center;font-size:13px;border-radius:2px;outline:none">' +
      '<button id="go" style="width:100%;margin-top:8px;padding:14px;background:#d32b1f;color:#fff;border:0;font-family:inherit;letter-spacing:.16em;font-weight:700;font-size:11px;cursor:pointer;border-radius:2px">OPEN THE DOOR</button>' +
      '<div id="err" style="font-size:10px;color:#d32b1f;margin-top:12px;min-height:14px;letter-spacing:.1em"></div>' +
    '</div>';
  document.body.appendChild(wrap);
  var input = document.getElementById('w');
  input.focus();
  function attempt(){
    if (input.value.trim().toLowerCase() === WORD) {
      sessionStorage.setItem('oeh', 'in');
      wrap.remove();
    } else {
      document.getElementById('err').textContent = 'WRONG WORD. TRY AGAIN.';
      input.select();
    }
  }
  document.getElementById('go').addEventListener('click', attempt);
  input.addEventListener('keydown', function(e){ if (e.key === 'Enter') attempt(); });
})();

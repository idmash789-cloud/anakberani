(()=>{
  const WA_NUMBER='6289691965404';
  const WA_TEXT='Halo Admin AnakBerani, saya minta bantuan untuk login/aktivasi akun AnakBerani. Email pembelian saya: ';
  const waUrl='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(WA_TEXT);
  const purchaseUrl='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent('Halo Admin AnakBerani, saya ingin membeli akses AnakBerani.');
  let errorTimer=null;

  function clearAuthError(){
    if(errorTimer){clearTimeout(errorTimer);errorTimer=null;}
    const inline=document.getElementById('auth-error');
    if(inline)inline.innerHTML='';
    document.getElementById('app-error')?.remove();
  }

  window.clearAuthError=clearAuthError;
  window.errorMessage=function(message){
    clearAuthError();
    const inline=document.getElementById('auth-error');
    if(inline){
      const box=document.createElement('div');
      box.className='callout danger auth-error-box';
      box.setAttribute('role','alert');
      const msg=document.createElement('span');
      msg.textContent=message;
      const close=document.createElement('button');
      close.type='button';
      close.className='auth-error-close';
      close.setAttribute('aria-label','Tutup pesan');
      close.textContent='×';
      close.onclick=clearAuthError;
      box.append(msg,close);
      inline.appendChild(box);
      return;
    }
    const node=document.createElement('div');
    node.id='app-error';
    node.className='callout danger app-error auth-error-box';
    node.setAttribute('role','alert');
    const msg=document.createElement('span');
    msg.textContent=message;
    const close=document.createElement('button');
    close.type='button';
    close.className='auth-error-close';
    close.setAttribute('aria-label','Tutup pesan');
    close.textContent='×';
    close.onclick=clearAuthError;
    node.append(msg,close);
    document.body.appendChild(node);
    errorTimer=setTimeout(clearAuthError,5000);
  };

  window.toggleAuthPassword=function(button){
    const input=button.parentElement.querySelector('input');
    const visible=input.type==='password';
    input.type=visible?'text':'password';
    button.textContent=visible?'Sembunyikan':'Tampilkan';
    button.setAttribute('aria-pressed',String(visible));
  };

  function showAuth(activating){
    clearAuthError();
    const heading=activating?'Aktifkan akun':'Selamat datang kembali';
    document.getElementById('app').innerHTML=`<main class="auth-shell">
      <section class="auth-brand">
        <div class="auth-wordmark"><img src="/icon.svg" width="38" height="38" alt=""> AnakBerani</div>
        <h1>Berani Aman,<br> Lawan Bully.</h1>
        <p>Latihan menjaga diri dan bercerita, ditemani orang tua.</p>
      </section>
      <form class="card auth-card" onsubmit="event.preventDefault();authenticate(this,${activating})">
        <header><h2>${heading}</h2><p>${activating?'Buat kata sandi dengan email yang digunakan saat membeli.':'Masuk dengan email pembelian untuk melanjutkan latihan.'}</p></header>
        ${activating?'<label for="parent-name">Nama orang tua</label><input id="parent-name" name="display_name" maxlength="80" autocomplete="name" required>':''}
        <label for="auth-email">Email pembelian</label>
        <input id="auth-email" name="email" type="email" autocomplete="username" maxlength="254" required>
        <label for="auth-password">${activating?'Kata sandi baru':'Kata sandi'}</label>
        <div class="password-field">
          <input id="auth-password" name="password" type="password" ${activating?'minlength="8"':''} maxlength="256" autocomplete="${activating?'new-password':'current-password'}" ${activating?'aria-describedby="password-hint"':''} required>
          <button type="button" aria-pressed="false" onclick="toggleAuthPassword(this)">Tampilkan</button>
        </div>
        ${activating?'<p id="password-hint" class="tiny">Minimal 8 karakter.</p>':''}
        <div id="auth-error" aria-live="polite"></div>
        <button class="btn btn-primary btn-block" type="submit">${activating?'Aktifkan akun':'Masuk'}</button>
        <p class="auth-secondary">${activating?'Sudah punya akun? <button type="button" onclick="authPage()">Masuk</button>':'Sudah membeli? <button type="button" onclick="paidActivationPage()">Aktifkan akun</button>'}</p>
        <footer class="auth-links">
          <a href="${purchaseUrl}" target="_blank" rel="noopener noreferrer">Beli AnakBerani</a>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Bantuan WhatsApp</a>
        </footer>
      </form>
    </main>`;
  }

  window.paidActivationPage=()=>showAuth(true);
  window.authPage=()=>showAuth(false);
})();

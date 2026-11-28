(()=>{
  function setMode(mode){
    if(mode===S.mode||(mode!=='child'&&mode!=='parent')||!mayLeave())return;
    S.mode=mode;
    S.page='home';
    S.lesson=null;
    save();
    render();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  function modeChooser(){
    return `<div class="mode-chooser" role="group" aria-label="Mode penggunaan">
      ${[['parent','Orang Tua'],['child','Anak']].map(([mode,label])=>
        `<button type="button" aria-pressed="${S.mode===mode}" onclick="setAnakBeraniMode('${mode}')">${label}</button>`
      ).join('')}
    </div>`;
  }

  window.setAnakBeraniMode=setMode;
  window.toggleMode=function(){setMode(S.mode==='child'?'parent':'child');};

  window.sidebar=function(){
    return `<aside class="sidebar">
      <div class="brand"><img src="/icon.svg" width="36" height="36" alt="">AnakBerani</div>
      <p class="tagline">Berani Aman, Lawan Bully</p>
      ${modeChooser()}
      <nav class="navlist" aria-label="Menu utama">${currentNavs().map(([id,icon,label])=>
        `<button type="button" class="navbtn ${S.page===id?'active':''}" ${S.page===id?'aria-current="page"':''} onclick="go('${id}')"><span class="ico" aria-hidden="true">${icon}</span>${label}</button>`
      ).join('')}</nav>
    </aside>`;
  };

  window.mobilebar=function(){
    const child=S.mode==='child';
    const primary=child?[['home','Hari Ini'],['program','Latihan'],['case','Cerita']]:[['home','Beranda'],['progress','Progres'],['case','Catatan']];
    const extra=currentNavs().filter(([page])=>!primary.some(([id])=>id===page));
    const item=(page,label)=>`<button type="button" ${S.page===page?'class="active" aria-current="page"':''} onclick="go('${page}')">${label}</button>`;
    return `<nav class="mobilebar" aria-label="Menu AnakBerani">
      ${primary.map(([page,label])=>item(page,label)).join('')}
      <details class="mobile-more"><summary>Lainnya</summary><div class="mobile-more-menu">${extra.map(([page,,label])=>item(page,label)).join('')}</div></details>
    </nav>`;
  };

  window.layout=function(content,title='Beranda'){
    const name=esc(A.child.name);
    document.getElementById('app').innerHTML=`<div class="shell">
      ${sidebar()}
      <div class="main">
        <header class="dashboard-header">
          <div class="dashboard-title"><img src="/icon.svg" width="34" height="34" alt=""><div><span>AnakBerani</span><strong>${esc(title)}</strong></div></div>
          <details class="profile-menu">
            <summary title="Menu profil"><span class="profile-initial" aria-hidden="true">${esc(Array.from(A.child.name.trim())[0]?.toUpperCase()||'A')}</span><span class="profile-name">${name}</span><span aria-hidden="true">⌄</span></summary>
            <div class="profile-actions"><button type="button" onclick="chooseChildren()">Ganti / tambah profil</button><button type="button" onclick="logout()">Keluar</button></div>
          </details>
          <div class="mobile-mode-wrap">${modeChooser()}</div>
        </header>
        <main class="page">${content}</main>
      </div>
      ${mobilebar()}
    </div>`;
  };
})();

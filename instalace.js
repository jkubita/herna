// Tlačítko „Přidat ikonu na plochu mobilu“ v patičce
(function () {
  const btn = document.getElementById('instalovat');
  const navod = document.getElementById('navod');
  const blok = document.getElementById('pata-ikona');
  if (!btn) return;

  // Web už je spuštěný z ikony na ploše – tlačítko nepotřebujeme
  const zIkony = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (zIkony) { blok.hidden = true; return; }

  // Android/Chrome umí nabídnout instalaci přímo
  let nabidka = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); nabidka = e; });
  addEventListener('appinstalled', () => {
    navod.innerHTML = 'Hotovo! Ikona Jáchymovy herny je na ploše.';
    navod.hidden = false;
    btn.hidden = true;
  });

  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);

  btn.addEventListener('click', async () => {
    if (nabidka) {
      nabidka.prompt();
      try { await nabidka.userChoice; } catch (e) {}
      nabidka = null;
      return;
    }
    if (ios) {
      navod.innerHTML = 'Ťukni dole (nebo nahoře) na tlačítko <b>Sdílet</b> – čtvereček se šipkou nahoru – a v nabídce vyber <b>Přidat na plochu</b>.';
    } else if (android) {
      navod.innerHTML = 'Ťukni vpravo nahoře na <b>⋮</b> (tři tečky) a vyber <b>Přidat na plochu</b> nebo <b>Nainstalovat aplikaci</b>.';
    } else {
      navod.innerHTML = 'Otevři tuhle stránku v mobilu a ťukni na toto tlačítko znovu – ukáže se návod pro tvůj telefon. Na počítači v Chromu najdeš ikonu instalace vpravo v adresním řádku.';
    }
    navod.hidden = false;
  });
})();

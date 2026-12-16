// Démonstration interactive de Quai (étude de concept).
// Tout est simulé dans la page : aucune donnée réelle, aucun appel réseau.
// Les textes saisis par le visiteur sont toujours insérés en texte brut (textContent).
(() => {
  const racine = document.querySelector('[data-demo]');
  if (!racine) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gabarit statique → élément (jamais de donnée saisie par le visiteur dans ces gabarits)
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const icone = (d, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const heure = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace(':', ' h ');
  const surVisibilite = (el, entre, sort) => new IntersectionObserver(([e]) => (e.isIntersecting ? entre() : sort()), { threshold: 0.2 }).observe(el);

  if (racine.dataset.demo === 'quai') quai(racine);

  // ================================================================== QUAI
  function quai(box) {
    const SCENARIOS = {
      creuse: ['Heure creuse', [30, 26, 22, 20, 16, 12]],
      matin: ['Pointe du matin', [98, 92, 80, 60, 38, 28]],
      soir: ['Pointe du soir', [92, 88, 74, 56, 44, 34]],
    };
    const NIVEAUX = [[45, 'Libre', '#7ed36a'], [75, 'Debout', '#f0b23a'], [101, 'Très chargé', '#e5574d']];
    const niveau = (v) => NIVEAUX.find(([max]) => v < max);

    box.append(h(`<div class="dq">
      <div class="demo-commandes" role="group" aria-label="Moment de la journée">
        ${Object.entries(SCENARIOS).map(([k, [nom]]) => `<button class="demo-btn" type="button" data-scenario="${k}" aria-pressed="false">${nom}</button>`).join('')}
        <button class="demo-btn demo-btn--plein" type="button" data-suivante>${icone('<path d="M4 12h14M13 6l6 6-6 6"/>')}Rame suivante</button>
      </div>
      <div class="dq-scene">
        <div class="dq-panneau">Prochaine rame <b>2 min</b></div>
        <div class="dq-voie"><div class="dq-rame">${[1, 2, 3, 4, 5, 6].map((n) => `<div class="dq-voiture"><div class="dq-fenetres"><i></i></div><span>Voiture ${n}</span><b></b></div>`).join('')}</div></div>
        <div class="dq-quai">
          <span class="dq-escalier">${icone('<path d="M3 20h4v-4h4v-4h4V8h4V4"/>')}Escalier</span>
          <div class="dq-foule" aria-hidden="true"></div>
          <div class="dq-conseil">${icone('<path d="M12 19V5M6 11l6-6 6 6"/>')}<span>Placez-vous ici</span></div>
        </div>
      </div>
      <div class="dq-tel" aria-live="polite">
        <small>Quai · votre station</small>
        <strong class="dq-titre"></strong>
        <ul class="dq-liste"></ul>
      </div>
    </div>`));

    const rame = box.querySelector('.dq-rame');
    const voitures = [...box.querySelectorAll('.dq-voiture')];
    const conseil = box.querySelector('.dq-conseil');
    const titre = box.querySelector('.dq-titre');
    const liste = box.querySelector('.dq-liste');
    const boutons = [...box.querySelectorAll('[data-scenario]')];
    const foule = box.querySelector('.dq-foule');
    const FOULE = { creuse: 4, matin: 16, soir: 12 };
    let scenario = 'matin';

    function remplir() {
      foule.replaceChildren(...Array.from({ length: FOULE[scenario] }, () => h(`<i></i>`)));
      const charges = SCENARIOS[scenario][1].map((v) => Math.max(6, Math.min(100, Math.round(v + Math.random() * 24 - 12))));
      charges.forEach((v, k) => {
        const [, mot, c] = niveau(v);
        voitures[k].style.setProperty('--p', `${v}%`);
        voitures[k].style.setProperty('--niv', c);
        voitures[k].querySelector('b').textContent = mot;
      });
      const k = charges.indexOf(Math.min(...charges));
      conseil.style.setProperty('--x', `${((k + 0.5) / 6) * 100}%`);
      titre.textContent = `Voiture ${k + 1} : ${charges[k] < 45 ? 'places assises' : 'moins de monde'}`;
      liste.replaceChildren(...charges.map((v, i) => {
        const [, mot, c] = niveau(v);
        const li = h(`<li><i></i><span></span><b></b></li>`);
        li.style.setProperty('--niv', c);
        li.querySelector('span').textContent = `Voiture ${i + 1}`;
        li.querySelector('b').textContent = mot;
        if (i === k) li.classList.add('conseille');
        return li;
      }));
    }

    function nouvelleRame() {
      if (calme) return remplir();
      rame.classList.add('part');
      setTimeout(() => {
        rame.classList.replace('part', 'arrive');
        void rame.offsetWidth; // repart de la droite
        remplir();
        rame.classList.remove('arrive');
      }, 480);
    }

    boutons.forEach((b) => b.addEventListener('click', () => {
      scenario = b.dataset.scenario;
      boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      nouvelleRame();
    }));
    box.querySelector('[data-suivante]').addEventListener('click', nouvelleRame);
    boutons[1].setAttribute('aria-pressed', 'true');
    remplir();
  }

})();

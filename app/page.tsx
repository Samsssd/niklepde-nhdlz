import { Droplets, Wind, ShieldCheck, Phone, MapPin, Users, ThermometerSun, Bell } from 'lucide-react';

export default function Page() {
  const gestes = [
    { title: 'Boire de l\u2019eau r\u00e9guli\u00e8rement', body: 'M\u00eame sans soif. Visez au moins 1,5 litre par jour, par petites quantit\u00e9s fr\u00e9quentes. \u00c9vitez l\u2019alcool et les boissons tr\u00e8s sucr\u00e9es.', detail: 'Priorit\u00e9 1' },
    { title: 'Rafra\u00eechir son corps', body: 'Douche ti\u00e8de, brumisateur, gant humide sur la nuque et le visage. L\u2019eau ti\u00e8de rafra\u00eechit mieux que l\u2019eau glac\u00e9e.', detail: 'Priorit\u00e9 2' },
    { title: 'Fermer et a\u00e9rer au bon moment', body: 'Volets et fen\u00eatres ferm\u00e9s en journ\u00e9e d\u00e8s que la temp\u00e9rature ext\u00e9rieure d\u00e9passe celle de l\u2019int\u00e9rieur. A\u00e9rer t\u00f4t le matin et tard le soir.', detail: 'Priorit\u00e9 3' },
    { title: 'Limiter l\u2019effort physique', body: 'Reportez les activit\u00e9s sportives et les d\u00e9placements aux heures les plus fra\u00eeches. Marchez \u00e0 l\u2019ombre, ralentissez le rythme.', detail: 'Priorit\u00e9 4' },
    { title: 'V\u00e9rifier sur ses proches', body: 'Un appel, un message, une visite. Les personnes isol\u00e9es sont les plus expos\u00e9es. Le contact humain est un acte de pr\u00e9vention.', detail: 'Priorit\u00e9 5' },
  ];

  const profils = [
    { title: 'Personnes \u00e2g\u00e9es', body: 'La sensation de soif diminue avec l\u2019\u00e2ge. Proposez de l\u2019eau r\u00e9guli\u00e8rement, sans attendre la demande. Surveillez les signes : confusion, fatigue inhabituelle, peau tr\u00e8s chaude.', detail: '\u00c2ge : 65 ans et plus', bar: '#E8A33D' },
    { title: 'Enfants et nourrissons', body: 'Le corps des enfants se d\u00e9shydrate plus vite. Faites-les boire fr\u00e9quemment, ne les laissez jamais dans un v\u00e9hicule, habillez-les l\u00e9ger et couvrez leur t\u00eate au soleil.', detail: '\u00c2ge : moins de 4 ans', bar: '#4DB6A9' },
    { title: 'Femmes enceintes', body: 'La grossesse augmente la charge thermique du corps. Hydratation renforc\u00e9e, \u00e9vitez les sorties aux heures chaudes, consultez en cas de contractions ou de malaise.', detail: 'Suivi m\u00e9dical recommand\u00e9', bar: '#D98BA3' },
    { title: 'Personnes malades chroniques', body: 'Diab\u00e8te, insuffisance cardiaque, troubles r\u00e9naux, traitements psychotropes : certaines pathologies et m\u00e9dicaments aggravent le risque. Adaptez le traitement sur avis m\u00e9dical, jamais seul.', detail: 'Demander conseil \u00e0 son m\u00e9decin', bar: '#5B7BA6' },
    { title: 'Travailleurs en ext\u00e9rieur', body: 'B\u00e2timent, agriculture, logistique : l\u2019exposition prolong\u00e9e exige pauses hydratation toutes les 20 minutes, zones d\u2019ombre, et surveillance mutuelle entre coll\u00e8gues.', detail: 'Pauses obligatoires', bar: '#C9744A' },
  ];

  const niveaux = [
    { title: 'Vigilance jaune', body: 'Soyez attentif. Pratiquez les gestes essentiels, restez inform\u00e9 de l\u2019\u00e9volution m\u00e9t\u00e9o.', detail: 'Chaleur localis\u00e9e et ponctuelle', color: '#E8C84A', extra: 'Surveillez les bulletins m\u00e9t\u00e9o locaux et pr\u00e9parez vos bouteilles d\u2019eau.' },
    { title: 'Vigilance orange', body: 'Soyez tr\u00e8s vigilant. Renforcez l\u2019hydratation, prot\u00e9gez les personnes fragiles, \u00e9vitez les efforts aux heures chaudes.', detail: 'Canicule confirm\u00e9e', color: '#E89545', extra: 'Contactez les personnes fragiles de votre entourage au moins une fois dans la journ\u00e9e.' },
    { title: 'Vigilance rouge', body: 'Mobilisation maximale. Restez au frais, contactez les proches fragiles, ne prenez pas la route, signalez tout malaise imm\u00e9diatement.', detail: 'Canicule exceptionnelle et durable', color: '#D85440', extra: 'Le syst\u00e8me de soins peut \u00eatre satur\u00e9. Ne d\u00e9placez un proche qu\u2019en cas d\u2019absolue n\u00e9cessit\u00e9.' },
  ];

  const checklist = [
    { title: 'Rep\u00e9rer la pi\u00e8ce la plus fra\u00eeche de mon logement', body: 'Souvent c\u00f4t\u00e9 nord, avec volets op\u00e9rants. C\u2019est l\u00e0 que vous passerez les heures chaudes.', detail: '\u00c0 faire une fois' },
    { title: 'Constituer une r\u00e9serve d\u2019eau', body: 'Bouteilles d\u2019eau, brumisateur, gants de toilette propres pour rafra\u00eechir la peau.', detail: '\u00c0 pr\u00e9parer en mai-juin' },
    { title: 'Noter les contacts utiles', body: 'M\u00e9decin traitant, proches \u00e0 pr\u00e9venir, mairie pour le registre des personnes fragiles.', detail: '\u00c0 garder accessible' },
    { title: 'Identifier les lieux frais \u00e0 proximit\u00e9', body: 'Biblioth\u00e8que, centre commercial climatis\u00e9, parc ombrag\u00e9, \u00e9glise. Sachez o\u00f9 aller si votre domicile devient inhabitable.', detail: '\u00c0 rep\u00e9rer en avance' },
    { title: 'Convenir d\u2019un syst\u00e8me de v\u00e9rification avec un proche', body: 'Un appel quotidien convenu \u00e0 l\u2019avance. C\u2019est le filet de s\u00e9curit\u00e9 le plus simple et le plus efficace.', detail: '\u00c0 organiser en famille' },
  ];

  return (
    <main className="min-h-screen bg-[#FBF6EE] text-[#1B2238] font-[var(--font-body)] antialiased selection:bg-[#E8A33D]/30 selection:text-[#1B2238]">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        {/* Decorative heat-wave SVG */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-[0.55] pointer-events-none"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="heatGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E8A33D" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#E8654E" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#1B2238" stopOpacity="0.12" />
            </linearGradient>
            <radialGradient id="sunGlow" cx="78%" cy="22%" r="42%">
              <stop offset="0%" stopColor="#E8A33D" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E8A33D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#sunGlow)" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M -100 ${420 + i * 70} C 280 ${320 + i * 70}, 520 ${520 + i * 70}, 760 ${400 + i * 70} S 1200 ${300 + i * 70}, 1560 ${440 + i * 70}`}
              fill="none"
              stroke="url(#heatGrad)"
              strokeWidth={1 + i * 0.4}
              opacity={0.85 - i * 0.08}
            />
          ))}
        </svg>

        <div className="relative mx-auto max-w-[1180px] px-6 pt-16 pb-24 sm:px-10 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-40">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-[#E8654E]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#1B2238]/70">
              Pr\u00e9vention canicule
            </span>
          </div>

          <h1 className="mt-8 max-w-[16ch] font-[var(--font-display)] text-[clamp(2.6rem,8vw,6.4rem)] font-extrabold leading-[0.98] tracking-[-0.02em]">
            Quand la chaleur monte,
            <br />
            les gestes simples
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 text-[#E8654E]">sauvent.</span>
              <span className="absolute bottom-2 left-0 z-0 h-[0.18em] w-full bg-[#E8A33D]/40" />
            </span>
          </h1>

          <p className="mt-8 max-w-[52ch] text-[1.05rem] leading-[1.65] text-[#1B2238]/80 sm:text-[1.15rem]">
            Hydratation, rafra\u00eechissement, vigilance : ce qu\u2019il faut faire, pour qui, et quand \u2014 sans panique, avec m\u00e9thode.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="#gestes-essentiels"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1B2238] px-7 py-3.5 text-[0.95rem] font-semibold text-[#FBF6EE] transition-colors duration-300 hover:bg-[#E8654E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2238]"
            >
              Voir les gestes essentiels
              <span className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">\u2193</span>
            </a>
            <a
              href="#personnes-fragiles"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1B2238]/20 px-7 py-3.5 text-[0.95rem] font-semibold text-[#1B2238] transition-colors duration-300 hover:border-[#1B2238]/60 hover:bg-[#1B2238]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2238]"
            >
              Identifier les personnes fragiles
            </a>
          </div>
        </div>
      </section>

      {/* ============ GESTES ESSENTIELS ============ */}
      <section id="gestes-essentiels" className="relative border-t border-[#1B2238]/8 bg-[#FBF6EE] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[720px] px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#E8654E]">Agir maintenant</span>
          </div>
          <h2 className="mt-5 font-[var(--font-display)] text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            Cinq gestes qui changent tout
          </h2>
          <p className="mt-5 text-[1rem] leading-[1.65] text-[#1B2238]/75">
            Ces actions ne demandent aucun \u00e9quipement particulier. Elles sont efficaces \u00e0 condition d\u2019\u00eatre appliqu\u00e9es d\u00e8s le d\u00e9but de l\u2019\u00e9pisode de chaleur, pas seulement au pic.
          </p>

          <ol className="mt-14 divide-y divide-[#1B2238]/10">
            {gestes.map((g, i) => (
              <li
                key={g.title}
                className="group grid grid-cols-[auto_1fr] gap-x-6 py-8 transition-colors duration-300 sm:gap-x-10 sm:py-10"
              >
                <div className="flex flex-col items-start">
                  <span className="font-[var(--font-display)] text-[3.5rem] font-black leading-none text-[#E8A33D] transition-colors duration-300 group-hover:text-[#E8654E] sm:text-[5rem]">
                    {i + 1}
                  </span>
                  <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B2238]/40">
                    {g.detail}
                  </span>
                </div>
                <div className="pt-1 sm:pt-2">
                  <h3 className="font-[var(--font-display)] text-[1.25rem] font-bold leading-[1.2] tracking-[-0.01em] sm:text-[1.5rem]">
                    {g.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-[1.65] text-[#1B2238]/75">
                    {g.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ PERSONNES FRAGILES ============ */}
      <section id="personnes-fragiles" className="border-t border-[#1B2238]/8 bg-[#F5EEE2] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1080px] px-6 sm:px-10">
          <div className="max-w-[640px]">
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#E8654E]">Qui est le plus expos\u00e9</span>
            <h2 className="mt-5 font-[var(--font-display)] text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              La chaleur ne frappe pas tout le monde de la m\u00eame fa\u00e7on
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.65] text-[#1B2238]/75">
              Certains profils supportent mal l\u2019\u00e9l\u00e9vation de temp\u00e9rature. Si vous en faites partie, ou si vous en accompagnez un, les gestes doivent \u00eatre renforc\u00e9s et surveill\u00e9s de plus pr\u00e8s.
            </p>
          </div>

          <div className="mt-14 flex flex-col gap-px overflow-hidden rounded-2xl border border-[#1B2238]/10">
            {profils.map((p, i) => (
              <div
                key={p.title}
                className="grid grid-cols-1 gap-6 px-6 py-8 transition-colors duration-300 sm:grid-cols-[260px_1fr] sm:gap-10 sm:px-10 sm:py-10"
                style={{ backgroundColor: i % 2 === 0 ? '#FBF6EE' : '#F1E8D8' }}
              >
                <div className="flex gap-5">
                  <span
                    className="block w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: p.bar }}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-[var(--font-display)] text-[1.35rem] font-bold leading-[1.15] tracking-[-0.01em] sm:text-[1.55rem]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1B2238]/45">
                      {p.detail}
                    </p>
                  </div>
                </div>
                <p className="text-[0.98rem] leading-[1.65] text-[#1B2238]/80 sm:text-[1.02rem] sm:pt-1">
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          {/* Contextual share moment */}
          <div className="mt-14 flex flex-col items-start gap-5 rounded-2xl border border-[#4DB6A9]/30 bg-[#4DB6A9]/8 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div className="flex items-start gap-4">
              <Users className="mt-0.5 h-6 w-6 shrink-0 text-[#4DB6A9]" aria-hidden="true" />
              <p className="max-w-[52ch] text-[0.98rem] leading-[1.6] text-[#1B2238]/85">
                Vous avez reconnu un proche dans ces profils&nbsp;? Partagez cette page autour de vous \u2014 un message peut suffire \u00e0 pr\u00e9venir.
              </p>
            </div>
            <a
              href="/"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#4DB6A9] px-6 py-3 text-[0.92rem] font-semibold text-[#FBF6EE] transition-colors duration-300 hover:bg-[#3a9a8d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4DB6A9]"
            >
              Partager la page
            </a>
          </div>
        </div>
      </section>

      {/* ============ NIVEAUX DE VIGILANCE ============ */}
      <section id="niveaux-vigilance" className="border-t border-[#1B2238]/8 bg-[#FBF6EE] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1080px] px-6 sm:px-10">
          <div className="max-w-[640px]">
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#E8654E]">Comprendre les signaux</span>
            <h2 className="mt-5 font-[var(--font-display)] text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              Quatre niveaux, quatre r\u00e9ponses
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.65] text-[#1B2238]/75">
              La vigilance m\u00e9t\u00e9orologique vous dit quand la situation devient s\u00e9rieuse. Plus le niveau monte, plus les gestes deviennent syst\u00e9matiques et collectifs.
            </p>
          </div>

          {/* Visual scale */}
          <div className="mt-16">
            <div className="relative h-3 w-full overflow-hidden rounded-full">
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(90deg, #E8C84A 0%, #E89545 50%, #D85440 100%)' }}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#1B2238]/10 sm:grid-cols-3">
              {niveaux.map((n) => (
                <div
                  key={n.title}
                  className="group relative flex flex-col bg-[#FBF6EE] px-6 py-8 transition-all duration-300 hover:bg-[#F5EEE2] sm:px-7 sm:py-9"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: n.color }}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B2238]/45">
                      {n.detail}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-[1.3rem] font-bold leading-[1.15] tracking-[-0.01em]">
                    {n.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.6] text-[#1B2238]/75">
                    {n.body}
                  </p>
                  <p className="mt-4 max-h-0 overflow-hidden text-[0.88rem] leading-[1.55] text-[#1B2238]/60 opacity-0 transition-all duration-300 group-hover:max-h-32 group-hover:opacity-100">
                    {n.extra}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ SE PREPARER ============ */}
      <section id="se-preparer" className="border-t border-[#1B2238]/8 bg-[#F5EEE2] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1080px] px-6 sm:px-10">
          <div className="max-w-[640px]">
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#E8654E]">Anticiper</span>
            <h2 className="mt-5 font-[var(--font-display)] text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              Pr\u00e9parez votre plan canicule avant l\u2019\u00e9t\u00e9
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.65] text-[#1B2238]/75">
              Quelques d\u00e9cisions prises \u00e0 l\u2019avance suffisent \u00e0 transformer la panique en r\u00e9flexe. Cochez ce que vous avez d\u00e9j\u00e0 mis en place.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
            {/* Checklist */}
            <ul className="flex flex-col gap-3">
              {checklist.map((c, i) => (
                <li key={c.title} className="relative">
                  <input
                    id={`prep-${i}`}
                    type="checkbox"
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={`prep-${i}`}
                    className="flex cursor-pointer gap-5 rounded-2xl border border-transparent px-5 py-5 transition-colors duration-300 hover:border-[#1B2238]/10 hover:bg-[#FBF6EE] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1B2238]"
                  >
                    <span className="relative mt-0.5 h-7 w-7 shrink-0 rounded-full border-2 border-[#E8A33D] transition-colors duration-300 peer-checked:border-[#4DB6A9] peer-checked:bg-[#4DB6A9]/15" />
                    <span className="flex flex-col">
                      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-[var(--font-display)] text-[1.1rem] font-bold leading-[1.2] tracking-[-0.01em] transition-colors duration-300 peer-checked:text-[#1B2238]/55">
                          {c.title}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B2238]/40">
                          {c.detail}
                        </span>
                      </span>
                      <span className="mt-2 text-[0.92rem] leading-[1.6] text-[#1B2238]/70">
                        {c.body}
                      </span>
                    </span>
                  </label>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="pointer-events-none absolute left-[34px] top-[30px] h-7 w-7 opacity-0 transition-opacity duration-300 peer-checked:opacity-100"
                    fill="none"
                    stroke="#4DB6A9"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </li>
              ))}
            </ul>

            {/* Useful numbers panel */}
            <aside className="h-fit rounded-3xl border border-[#1B2238]/12 bg-[#1B2238] p-7 text-[#FBF6EE] sm:p-8">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-[#E8A33D]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8A33D]">Num\u00e9ros utiles</span>
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-[1.4rem] font-bold leading-[1.15] tracking-[-0.01em]">
                Gardez ces contacts \u00e0 port\u00e9e de main
              </h3>

              <ul className="mt-7 flex flex-col divide-y divide-white/10">
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="flex items-center gap-3 text-[0.95rem] text-[#FBF6EE]/80">
                    <Phone className="h-4 w-4 text-[#4DB6A9]" aria-hidden="true" />
                    Urgences m\u00e9dicales
                  </span>
                  <span className="font-[var(--font-display)] text-[1.4rem] font-extrabold tracking-tight text-[#FBF6EE]">15</span>
                </li>
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="flex items-center gap-3 text-[0.95rem] text-[#FBF6EE]/80">
                    <Phone className="h-4 w-4 text-[#4DB6A9]" aria-hidden="true" />
                    Urgences europ\u00e9ennes
                  </span>
                  <span className="font-[var(--font-display)] text-[1.4rem] font-extrabold tracking-tight text-[#FBF6EE]">112</span>
                </li>
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="flex items-center gap-3 text-[0.95rem] text-[#FBF6EE]/80">
                    <ThermometerSun className="h-4 w-4 text-[#4DB6A9]" aria-hidden="true" />
                    Info canicule
                  </span>
                  <span className="font-[var(--font-display)] text-[1.4rem] font-extrabold tracking-tight text-[#FBF6EE]">0 800 06 66 66</span>
                </li>
              </ul>

              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A33D]" aria-hidden="true" />
                <p className="text-[0.85rem] leading-[1.55] text-[#FBF6EE]/70">
                  Inscrivez-vous ou inscrivez un proche sur le registre communal des personnes fragiles aupr\u00e8s de votre mairie.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

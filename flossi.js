// ===== Flossi: the W&L Pre-Dental Club helper =====
// Not a live AI. Flossi matches questions to answers the club wrote from this website's own pages.
// Nothing typed here leaves the browser. To add or change answers, edit the QA list below.
(function () {
  const ico = n => `<svg class="ico" aria-hidden="true"><use href="images/icons.svg#i-${n}"/></svg>`;
  const link = (href, text) => `<a href="${href}">${text} →</a>`;

  // Each entry: q = the question as shown on a button, k = keywords (more specific = higher weight), a = answer HTML.
  const QA = [
    { id: 'dat-when', q: 'When should I take the DAT?', k: ['dat when', 'take the dat', 'dat timing', 'when dat', 'dat date', 'test date', 'schedule dat'],
      a: `Most students test in the <strong>spring or early summer of junior year</strong>, after finishing Organic Chemistry, so scores are ready when AADSAS opens. If you're planning a gap year, you have more time. Leave room for a retake: you have to wait <strong>60 days</strong> between attempts. ${link('apply.html', 'DAT & Apply')}` },
    { id: 'dat-study', q: 'How should I study for the DAT?', k: ['study dat', 'dat prep', 'dat study', 'bootcamp', 'princeton', 'kaplan', 'practice test', 'prep', 'how long study', 'resources'],
      a: `About <strong>3 months</strong> of study is typical. Club members' top pick is <strong>DAT Bootcamp</strong>, especially its full-length practice tests. Princeton Review offers formal classes, Kaplan is another option, and ADA/ADEA has a short free practice test. ${link('apply.html', 'DAT & Apply')}` },
    { id: 'dat-cost', q: 'How much does the DAT cost?', k: ['dat cost', 'dat fee', 'dat price', 'cost dat', 'dat waiver', 'how much dat'],
      a: `The DAT exam fee is <strong>$580</strong> (2026), which includes sending scores to the schools you pick when you sign up. A <strong>partial fee waiver</strong> covers 50% for first-time test takers with financial hardship who get financial aid from their school. ${link('money.html', 'Paying for It')}` },
    { id: 'apply-cost', q: 'How much does applying cost?', k: ['application cost', 'apply cost', 'aadsas fee', 'aadsas cost', 'how much apply', 'expensive', 'fees', 'budget', 'cost'],
      a: `AADSAS charges <strong>$264</strong> for the first school and <strong>$115</strong> for each additional one, so 10 schools costs $1,299. Many schools also charge a secondary fee. ADEA's <strong>Fee Assistance Program</strong> waives fees for 3 schools if you qualify; it reopens in April 2027. ${link('money.html', 'Paying for It')}` },
    { id: 'aadsas', q: 'When does AADSAS open?', k: ['aadsas', 'application open', 'when apply', 'apply when', 'deadline', 'deadlines', 'timeline', 'rolling', 'submit'],
      a: `AADSAS opens in <strong>early May</strong>. Early June is the first day to submit, and that's what to aim for, since schools admit on a rolling basis. Secondaries and interviews happen in fall and winter, and the latest school deadlines are in <strong>February</strong>. ${link('apply.html', 'DAT & Apply')}` },
    { id: 'statement', q: 'How long is the personal statement?', k: ['personal statement', 'essay', 'statement', 'characters', 'why dentist'],
      a: `The AADSAS personal statement is <strong>4,500 characters</strong>. It should explain who you are and, most importantly, why you want to be a dentist. ${link('apply.html', 'DAT & Apply')}` },
    { id: 'courses', q: 'What classes do I need?', k: ['classes', 'courses', 'prereq', 'prereqs', 'prerequisite', 'requirements', 'required', 'biology', 'chemistry', 'orgo', 'organic', 'physics', 'biochem'],
      a: `Almost every school requires <strong>biology, general chemistry, organic chemistry, and physics</strong>, each with lab. Biochemistry, English, and math vary by school. The Courses page matches each one to W&amp;L course numbers, like BIOL 1111/1112 and CHEM 2314/2324. ${link('courses.html', 'Courses')}` },
    { id: 'first-year', q: 'What should I do my first year?', k: ['first year', 'first-year', 'freshman', 'start', 'beginning', 'just starting'],
      a: `Take Fundamentals of Biology with lab (BIOL 1111/1112), General Chemistry with lab (CHEM 1204/1204L), and the first-year writing seminar (WRIT 1000). Meet Brittany Carr, join the club, shadow a general dentist over a break, and start logging your hours. ${link('roadmap.html', '4-Year Roadmap')}` },
    { id: 'shadow-where', q: 'Where can I shadow near Lexington?', k: ['shadow', 'shadowing', 'dentist near', 'lexington dentist', 'where shadow', 'find dentist'],
      a: `Local options include <strong>Shenandoah Dental Studio, Hull Dentistry, Lexington Smiles, and Dental Health Associates</strong> for general dentistry, and <strong>Blue Ridge Oral Surgery</strong> for a specialty. Call or stop by with a short résumé and be flexible about times. ${link('experience.html', 'Shadow & Serve')}` },
    { id: 'shadow-hours', q: 'How many shadowing hours do I need?', k: ['how many hours', 'hours need', 'shadowing hours', 'enough hours', 'minimum hours'],
      a: `It <strong>varies by school</strong>, so check each school's admissions page. What this site recommends: keep most of your hours in <strong>general dentistry</strong> and add at least one specialty. You can track your totals on ${link('hours.html', 'My Hours')}` },
    { id: 'log', q: 'How do I track my hours?', k: ['track hours', 'log', 'log hours', 'record hours', 'keep track', 'my hours', 'notes'],
      a: `Use the <strong>My Hours</strong> page to log the date, place, supervisor, hours, and notes for each shadowing, service, or clinical experience. It totals everything and lets you download a copy. ${link('hours.html', 'My Hours')}` },
    { id: 'volunteer', q: 'Where can I volunteer?', k: ['volunteer', 'service', 'community service', 'volunteering', 'red cross', 'ram', 'spca'],
      a: `Options include the W&amp;L Red Cross Club, Remote Area Medical (the W&amp;L RAM club or RAM's free clinics), the Rockbridge hospital through Carilion Clinic, the Lexington SPCA, W&amp;L GivePulse, and City of Lexington openings. Dental schools especially value service in dental and underserved care. ${link('experience.html', 'Shadow & Serve')}` },
    { id: 'advisor', q: 'Who is the pre-health advisor?', k: ['advisor', 'adviser', 'brittany', 'carr', 'pre-health', 'prehealth', 'advising', 'counselor'],
      a: `<strong>Brittany Carr</strong>, Assistant Director of Career and Professional Development for Pre-Health Professions. Elrod Commons 306 · 540-458-4151 · <a href="mailto:bcarr@wlu.edu">bcarr@wlu.edu</a>. ${link('experience.html', 'Shadow & Serve')}` },
    { id: 'gap', q: 'Should I take a gap year?', k: ['gap year', 'gap', 'year off', 'post-bacc', 'postbacc', 'post bacc', 'masters', 'peace corps', 'americorps'],
      a: `Gap years are common and often help. One works best when it fixes a specific weak spot: a post-bacc for grades, dental assisting for exposure, AmeriCorps or Peace Corps for service, a research job for academic depth. Talk it over with Brittany Carr in junior year. ${link('gapyear.html', 'Gap Year')}` },
    { id: 'scholarships', q: 'Are there scholarships for dental school?', k: ['scholarship', 'scholarships', 'pay for', 'paying', 'hpsp', 'military', 'army', 'navy', 'air force', 'nhsc', 'ihs', 'loan', 'money', 'financial aid'],
      a: `Several programs pay for dental school in exchange for service: the <strong>NHSC Scholarship</strong>, <strong>Navy, Army, and Air Force HPSP</strong>, and the <strong>Indian Health Service</strong> scholarship. Read each one's service terms carefully. ${link('money.html', 'Paying for It')}` },
    { id: 'join', q: 'How do I join the club?', k: ['join', 'club', 'member', 'membership', 'sign up', 'groupme', 'linktree', 'get involved'],
      a: `Reach out to <strong>Sydney Irwin</strong> at <a href="mailto:sirwin@mail.wlu.edu">sirwin@mail.wlu.edu</a> to get added. The club Linktree has the GroupMe, Instagram, and more. ${link('contact.html', 'Contact')}` },
    { id: 'dexterity', q: 'How do I show manual dexterity?', k: ['manual dexterity', 'dexterity', 'hands', 'hand skills', 'art', 'sculpture'],
      a: `Studio art, lab work, a musical instrument, crafts, or building things all count, so put them on your application. At W&amp;L, Introductory Sculpture (ARTS 1501), Handbuilding Clay Sculpture (ARTS 2502), and Introductory Drawing (ARTS 1101) are good picks. ${link('courses.html', 'Courses')}` },
    { id: 'letters', q: 'Who should write my letters?', k: ['letter', 'letters', 'recommendation', 'rec letter', 'references', 'professor'],
      a: `Get to know <strong>2 science professors</strong> by sophomore year, since you'll need letters from them. When you ask, give your writers at least a month, plus your résumé. ${link('roadmap.html', '4-Year Roadmap')}` },
    { id: 'interview', q: 'How do I prepare for interviews?', k: ['interview', 'interviews', 'mmi', 'mock interview'],
      a: `Do mock interviews with the club and Career &amp; Professional Development, and practice both traditional and MMI-style questions. Be ready to explain why you want to be a dentist. ${link('roadmap.html', '4-Year Roadmap')}` },
    { id: 'vcu', q: 'Which dental schools should I apply to?', k: ['vcu', 'virginia', 'in-state', 'in state', 'which schools', 'school list', 'pick schools', 'compare schools'],
      a: `Virginia's only dental school is <strong>VCU School of Dentistry</strong> in Richmond, and public schools often favor in-state applicants. To compare schools, BoosterPrep has admissions data for all of them, and the ADEA Dental School Explorer (paid) has official profiles. ${link('apply.html', 'DAT & Apply')}` },
    { id: 'spring', q: 'How should I use Spring Term and summers?', k: ['spring term', 'summer', 'summers', 'break'],
      a: `Use Spring Term and summers for <strong>shadowing and service</strong>, when you're not juggling a full course load. ${link('roadmap.html', '4-Year Roadmap')}` },
    { id: 'plan', q: 'What should I do right now?', k: ['what should i do', 'next step', 'next steps', 'plan', 'checklist', 'where do i start', 'help me plan'],
      a: `Try the <strong>Your Path</strong> planner: answer 8 quick questions and get a checklist for exactly where you are, with the most urgent steps first. ${link('planner.html', 'Your Path')}` },
  ];
  const STARTERS = ['plan', 'dat-when', 'shadow-where', 'apply-cost'];
  const STOP = new Set('a an the i im i\'m my me to do does is are of for in on at and or how what when where who which should can could would will be it this that with about need do you your get'.split(' '));
  const norm = s => s.toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').replace(/\s+/g, ' ').trim();

  function match(text) {
    const t = ' ' + norm(text) + ' ';
    const words = t.trim().split(' ').filter(w => w && !STOP.has(w));
    let best = null, bestScore = 0;
    for (const item of QA) {
      let score = 0;
      for (const k of item.k) {
        if (k.includes(' ')) { if (t.includes(' ' + k + ' ') || t.includes(k)) score += 3; }
        else if (words.includes(k) || words.includes(k + 's') || words.some(w => w.length > 4 && w.startsWith(k))) score += 1.5;
      }
      if (norm(item.q) === norm(text)) score += 10;
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return bestScore >= 1.5 ? best : null;
  }

  // ----- UI -----
  const root = document.createElement('div');
  root.className = 'flossi';
  root.innerHTML = `
    <button class="flossi-fab" type="button" aria-expanded="false" aria-controls="flossiPanel">
      <img src="images/logo-header.png" alt="" width="34" height="34"><span>Ask Flossi</span>
    </button>
    <section class="flossi-panel" id="flossiPanel" role="dialog" aria-label="Ask Flossi" hidden>
      <header>
        <img src="images/logo-header.png" alt="" width="40" height="40">
        <div><strong>Flossi</strong><small>Your W&amp;L pre-dental helper</small></div>
        <button type="button" class="flossi-close" aria-label="Close">${ico('x')}</button>
      </header>
      <div class="flossi-msgs" aria-live="polite"></div>
      <form class="flossi-input">
        <input type="text" maxlength="200" placeholder="Ask a question…" aria-label="Ask Flossi a question">
        <button type="submit" aria-label="Send">${ico('send')}</button>
      </form>
      <div class="flossi-fine">Answers come from this website. Not official advising. Nothing you type leaves your browser.</div>
    </section>`;
  document.body.append(root);

  const fab = root.querySelector('.flossi-fab'), panel = root.querySelector('.flossi-panel');
  const msgs = root.querySelector('.flossi-msgs'), input = root.querySelector('.flossi-input input');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function say(html, who = 'bot') {
    const m = document.createElement('div');
    m.className = 'fm ' + who; m.innerHTML = html; msgs.append(m);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function chips(ids) {
    const wrap = document.createElement('div'); wrap.className = 'fchips';
    ids.forEach(id => {
      const item = QA.find(x => x.id === id); if (!item) return;
      const b = document.createElement('button'); b.type = 'button'; b.textContent = item.q;
      b.addEventListener('click', () => ask(item.q));
      wrap.append(b);
    });
    msgs.append(wrap); msgs.scrollTop = msgs.scrollHeight;
  }
  function related(item) {
    const others = QA.filter(x => x !== item);
    // pick two that share the same destination page first, then fill
    const page = (item.a.match(/href="([^"]+\.html)"/) || [])[1];
    const same = others.filter(x => page && x.a.includes(`href="${page}"`));
    const pool = [...same, ...others.filter(x => !same.includes(x))];
    return pool.slice(0, 2).map(x => x.id);
  }
  function ask(text) {
    text = text.trim(); if (!text) return;
    say(esc(text), 'me');
    const t = norm(text);
    setTimeout(() => {
      if (/^(hi|hey|hello|yo|hiya)\b/.test(t) && t.split(' ').length <= 3) { say("Hi! What can I help you with?"); chips(STARTERS); return; }
      if (/\b(thanks|thank you|thx|ty)\b/.test(t)) { say("You're welcome! Good luck on the path to dental school."); return; }
      const item = match(text);
      if (item) { say(item.a); chips(related(item)); }
      else {
        say(`I don't have an answer for that one yet. For anything I can't cover, email the club at <a href="mailto:sirwin@mail.wlu.edu">sirwin@mail.wlu.edu</a> or the pre-health advisor, Brittany Carr, at <a href="mailto:bcarr@wlu.edu">bcarr@wlu.edu</a>. Here are some things I can help with:`);
        chips(STARTERS);
      }
    }, 350);
  }

  let opened = false;
  function toggle(open) {
    panel.hidden = !open; fab.setAttribute('aria-expanded', String(open));
    root.classList.toggle('open', open);
    if (open && !opened) {
      opened = true;
      say("Hi, I'm <strong>Flossi</strong>! I answer common pre-dental questions using what's on this site. Pick one or type your own.");
      chips(STARTERS);
    }
    if (open) input.focus();
  }
  fab.addEventListener('click', () => toggle(panel.hidden));
  root.querySelector('.flossi-close').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
  root.querySelector('.flossi-input').addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; });

  window.Flossi = { open: () => toggle(true), ask }; // used by the "Ask Flossi" links on pages
})();

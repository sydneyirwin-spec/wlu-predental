// ===== W&L Pre-Dental Club: shared header, footer, and page behavior =====
// Edit PAGES to add, remove, or rename pages. The nav and next/prev links update everywhere.
const PAGES = [
  { file: 'index.html',      label: 'Home' },
  { file: 'planner.html',    label: 'Your Path' },
  { file: 'roadmap.html',    label: '4-Year Roadmap' },
  { file: 'courses.html',    label: 'Courses' },
  { file: 'experience.html', label: 'Shadow & Serve' },
  { file: 'hours.html',      label: 'My Hours' },
  { file: 'apply.html',      label: 'DAT & Apply' },
  { file: 'money.html',      label: 'Paying for It' },
  { file: 'gapyear.html',    label: 'Gap Year' },
  { file: 'contact.html',    label: 'Contact' },
];

(function () {
  const here = location.pathname.split('/').pop() || 'index.html';
  const idx = Math.max(0, PAGES.findIndex(p => p.file === here));

  // Header
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="nav-wrap">
      <a class="logo" href="index.html"><img class="logo-img" src="images/logo-header.png" alt="" width="42" height="42"> W&amp;L Pre-Dental Guide</a>
      <button class="menu-btn" aria-label="Open menu"><svg class="ico" aria-hidden="true"><use href="images/icons.svg#i-menu-2"/></svg></button>
      <nav class="nav-links">
        ${PAGES.map(p => `<a href="${p.file}" class="${p.file === PAGES[idx].file ? 'active' : ''}">${p.label}</a>`).join('')}
      </nav>
    </div>`;
  document.body.prepend(header);
  header.querySelector('.menu-btn').addEventListener('click', () =>
    header.querySelector('.nav-links').classList.toggle('open'));

  // Next / previous page links
  const slot = document.getElementById('next-up');
  if (slot) {
    const prev = PAGES[idx - 1], next = PAGES[idx + 1];
    slot.className = 'next-up';
    slot.innerHTML =
      (prev ? `<a href="${prev.file}"><small>← Back</small>${prev.label}</a>` : '<span></span>') +
      (next ? `<a class="next" href="${next.file}"><small>Next →</small>${next.label}</a>` : '');
  }

  // Footer
  // Change this date whenever you review or update the site's facts (fees, dates, links).
  const LAST_UPDATED = 'December 16, 2026';
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div><img src="images/logo-header.png" alt="" width="22" height="22" style="vertical-align:-5px;border-radius:50%"> <strong>W&amp;L Pre-Dental Club</strong> · Washington and Lee University · Lexington, VA</div>
    <div style="margin-top:.5rem">
      <a href="https://www.adea.org/" target="_blank" rel="noopener">ADEA</a> ·
      <a href="https://www.ada.org/education/testing/dental-admission-test" target="_blank" rel="noopener">DAT</a> ·
      <a href="https://www.wlu.edu/profile/carr-brittany" target="_blank" rel="noopener">W&amp;L Pre-Health Advising</a> ·
      <a href="contact.html">Contact the club</a>
    </div>
    <div class="small">Student-run. This site is not official university advising. Always check requirements with each dental school.</div>
    <div class="small">Last updated ${LAST_UPDATED}. Fees and dates change every year, so confirm them on the official pages.</div>`;
  document.body.append(footer);

  // Flossi helper on every page
  const fl = document.createElement('script');
  fl.src = 'flossi.js?v=20261216b';
  document.body.append(fl);

  // Year tabs (roadmap page)
  document.querySelectorAll('.year-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.year-tabs button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.year-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });
})();

// ===== Your Path planner =====
// Answers and checkmarks are saved in this browser only (localStorage), never sent anywhere.
const PLAN_KEY = 'wlPredentalPlan';
const PLAN_QUESTIONS = ['year', 'prereqs', 'shadow', 'service', 'dat', 'va', 'applied', 'gapplan'];
const loadSaved = () => { try { return JSON.parse(localStorage.getItem(PLAN_KEY)) || null; } catch { return null; } };
const savePlan = data => { try { localStorage.setItem(PLAN_KEY, JSON.stringify(data)); } catch {} };

function buildPlan(e, fromSaved = false) {
  if (e) e.preventDefault();
  const val = name => (document.querySelector(`input[name="${name}"]:checked`) || {}).value;
  const year = val('year'), prereqs = val('prereqs'), shadow = val('shadow'), dat = val('dat'), va = val('va'), service = val('service'), applied = val('applied');
  const y = year === 'gap' ? 5 : Number(year);
  // Gap-year plans only matter for students who aren't already in one.
  const gapPlan = y === 5 ? null : val('gapplan');
  const tasks = [];
  const add = (text, why, urgent = false, link = null) => tasks.push({ text, why, urgent, link });

  if (y <= 2) add('Meet Brittany Carr, W&L\'s pre-health advisor', 'Elrod Commons 306 · bcarr@wlu.edu. She can help you map out your courses.', false, 'experience.html');
  add('Keep an hours log (date, place, supervisor, hours)', 'AADSAS asks for exact hours and contacts, and it\'s hard to remember them later. Use the My Hours page.', false, 'hours.html');

  // Courses (W&L course numbers from club members)
  if (prereqs === 'none') {
    add('Start Fundamentals of Bio with lab (BIOL 1111/1112) and General Chem with lab (CHEM 1204/1204L)', 'These come first in the sequence.', y >= 2, 'courses.html');
  } else if (prereqs === 'some') {
    add('Take Organic Chem I & II with lab (CHEM 2314/2324 + labs)', 'Orgo is a big part of the DAT, so finish it before you test.', y >= 3, 'courses.html');
    add('Add a second bio, like Genetics with lab (BIOL 2220/2221) or Cell Bio (BIOL 2230/2231)', 'Most schools want 2 semesters of bio with lab.', false, 'courses.html');
  } else if (prereqs === 'most') {
    add('Take General Physics I & II (PHYS 1101/1102)', 'Physics is on most schools\' required list.', y >= 3, 'courses.html');
    add('Consider Biochem I (CHEM 3413)', 'Some schools require it, so check your list.', false, 'courses.html');
  } else {
    add('Look at recommended extras: Anatomy & Physiology (BIOL 2600), Microbiology (BIOL 3200), stats, psych or soc', 'These can make you stronger and some schools require them.', false, 'courses.html');
    if (applied !== 'yes') add('Check whether your schools require Biochem I (CHEM 3413)', 'It isn\'t part of the core four, but some schools require it. Take it before you apply if yours do.', false, 'courses.html');
  }

  // Shadowing
  if (shadow === '0') add('Get your first shadowing hours', 'Start with a general dentist in Lexington, like Dr. Hull, Lexington Smiles, or Dr. Paredes at Shenandoah Dental Studio.', y >= 2, 'experience.html');
  else if (shadow === 'low') add('Keep building shadowing hours', 'Most of your hours should be in general dentistry, but add a specialist too, like Blue Ridge Oral Surgery.', y >= 3, 'experience.html');
  else if (shadow === 'mid') add('Add a specialty to your shadowing', 'Shadowing different kinds of dentists shows you know what the career involves.', false, 'experience.html');

  // Service
  if (service === 'none') add('Pick one service activity to stick with', 'For example, W&L Red Cross Club, the Remote Area Medical club, Rockbridge hospital, or the Lexington SPCA.', y >= 2, 'experience.html');
  else add('Go for a leadership role in your service group', 'Dental schools value leadership in dental or service organizations.', false, 'experience.html');

  add('Do something that shows manual dexterity', 'Studio art, lab work, an instrument, crafts, building things. Put it on your application.');

  // DAT
  if (y >= 2 && dat === 'no') {
    add(y >= 3 ? 'Start DAT prep and pick a test date' : 'Plan when you\'ll take the DAT', 'Most people study for about 3 months, and you can only retake it after 60 days.', y >= 4 || (y === 3 && gapPlan !== 'yes'), 'apply.html');
  }
  if (dat === 'studying') add('Use full-length practice tests (e.g. DAT Bootcamp)', 'Practicing the full test is what members said helped most.', y >= 3, 'apply.html');
  if (dat === 'taken' && applied !== 'yes') add('Compare your DAT score to your schools\' averages', 'BoosterPrep has admissions data for every school. If you decide to retake, you have to wait 60 days between attempts.', false, 'apply.html');

  // Gap-year plans
  if (y <= 2 && gapPlan === 'yes') add('Keep your gap year in mind as you plan', 'Knowing early lets you plan it around a weak spot, like grades, the DAT, hours, or service.', false, 'gapyear.html');
  if (y >= 3 && y <= 4 && applied !== 'yes' && gapPlan === 'unsure') add('Talk with Brittany Carr about whether a gap year makes sense for you', 'Elrod Commons 306 · bcarr@wlu.edu. A gap year with a clear purpose strengthens an application, so decide what yours would be for.', y === 3, 'gapyear.html');

  // Application
  const juniorWithGap = y === 3 && gapPlan === 'yes';
  const applyingNext = y === 3 || (y >= 4 && applied !== 'yes');
  if (applyingNext) {
    if (juniorWithGap) {
      add('Ask professors for letters while they know you well', 'Even if you apply after graduating, ask while your classes with them are fresh. Give writers at least a month, plus your résumé.', false, 'apply.html');
      add('Plan to apply the summer after you graduate', 'AADSAS opens in early May and you can submit in early June. With a gap year, that\'s the summer after senior year, which gives you senior year to strengthen your application.', false, 'apply.html');
      add('Pick a gap-year plan that fixes a weak spot', 'Grades, DAT, hours, or service: choose the option that helps most.', false, 'gapyear.html');
    } else {
      add('Ask for letters of recommendation', 'Give your writers at least a month, plus your résumé.', false, 'apply.html');
      add(y === 4 ? 'Submit AADSAS early, in early June after you graduate' : 'Submit AADSAS early, in early June',
          'It opens in early May. Schools accept people on a rolling basis, so earlier is better.', !(y === 3 && gapPlan === 'unsure'), 'apply.html');
    }
    add('Draft your personal statement (4,500 characters)', 'Explain who you are and why you want to be a dentist.', false, 'apply.html');
    add('Budget for application costs', 'The DAT, AADSAS, and secondary fees add up. See if you qualify for the DAT fee waiver or ADEA\'s Fee Assistance Program.', false, 'money.html');
  }
  if (y >= 4 && applied !== 'yes') {
    if (gapPlan === 'yes') add('Line up your gap-year job or program', 'Pick something that makes your application stronger, like dental assisting, a post-bacc, research, or service.', true, 'gapyear.html');
    else if (y === 4) add('Use the time before you apply well', 'Most people who apply after senior year spend a gap year working or studying. Pick something that makes your application stronger.', false, 'gapyear.html');
  }
  if (applied === 'yes') {
    add('Turn secondaries around fast', 'Rolling admissions reward speed.', true, 'apply.html');
    add('Do a mock interview with the club or Career & Professional Development', 'Practice both traditional and MMI-style questions.');
    add('Look into service scholarships like NHSC and HPSP', 'Some deadlines come before you\'ve been accepted.', false, 'money.html');
    add('Have a plan B ready', 'A strong gap year can make your next application stronger.', false, 'gapyear.html');
  }
  if (y === 5) add('Make your gap year count', 'Pick something that fixes a weak spot in your application, like grades, DAT, hours, or service.', true, 'gapyear.html');

  if (va === 'yes') add('Look closely at VCU School of Dentistry', 'It\'s Virginia\'s only dental school, and public schools often favor in-state applicants.', false, 'apply.html');
  else add('Look at your home state\'s public dental schools', 'In-state applicants often have an advantage.', false, 'apply.html');

  tasks.sort((a, b) => b.urgent - a.urgent);

  const names = { 1: 'First-year', 2: 'Sophomore', 3: 'Junior', 4: 'Senior', 5: 'Gap year' };
  document.getElementById('resultsTitle').textContent = `Your ${names[y]} game plan`;
  const list = document.getElementById('taskList');
  // Keep checkmarks by task text, so changing an answer doesn't wipe tasks that are still on the list.
  const saved = loadSaved() || {};
  const checked = new Set(saved.checked || []);
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  list.innerHTML = tasks.map(t => `
    <label class="task ${t.urgent ? 'urgent' : ''}">
      <input type="checkbox" data-key="${esc(t.text)}" ${checked.has(t.text) ? 'checked' : ''}>
      <span>${t.urgent ? '<span class="tag">Do this soon</span><br>' : ''}<strong>${t.text}</strong>
        <small>${t.why}${t.link ? ` <a href="${t.link}">Learn more →</a>` : ''}</small></span>
    </label>`).join('');

  const bar = document.querySelector('.progress > div');
  const count = document.getElementById('doneCount');
  const update = () => {
    const boxes = list.querySelectorAll('input');
    const done = [...boxes].filter(b => b.checked).length;
    bar.style.width = (done / boxes.length * 100) + '%';
    count.textContent = `${done} of ${boxes.length} done`;
    boxes.forEach(b => b.closest('.task').classList.toggle('done', b.checked));
    savePlan({
      answers: Object.fromEntries(PLAN_QUESTIONS.map(q => [q, val(q)])),
      checked: [...boxes].filter(b => b.checked).map(b => b.dataset.key),
    });
  };
  list.querySelectorAll('input').forEach(b => b.addEventListener('change', update));
  update();

  const r = document.getElementById('results');
  r.style.display = 'block';
  if (!fromSaved) r.scrollIntoView({ behavior: 'smooth' });
}

// On the planner page: bring back a saved plan, and wire up the "clear" button.
(function () {
  if (!document.querySelector('form.planner')) return;
  const gapQ = document.getElementById('gapQuestion');
  const syncGapQ = () => { if (gapQ) gapQ.style.display = document.getElementById('y5').checked ? 'none' : ''; };
  document.querySelectorAll('input[name="year"]').forEach(i => i.addEventListener('change', syncGapQ));
  const saved = loadSaved();
  if (saved && saved.answers) {
    Object.entries(saved.answers).forEach(([q, v]) => {
      const input = [...document.querySelectorAll(`input[name="${q}"]`)].find(i => i.value === v);
      if (input) input.checked = true;
    });
    buildPlan(null, true);
  }
  syncGapQ();
  const clear = document.getElementById('clearPlan');
  if (clear) clear.addEventListener('click', () => {
    try { localStorage.removeItem(PLAN_KEY); } catch {}
    document.querySelector('form.planner').reset();
    syncGapQ();
    document.getElementById('results').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

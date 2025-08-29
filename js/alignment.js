/*
 * Alignment test logic: randomises items, tracks answers, shows email gate,
 * calculates scores, displays results and sign-up form when appropriate.
 */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    { id:'E1', axis:'Ethics', dir:+1, text:"It’s better to follow clear rules than to improvise in the moment." },
    { id:'E2', axis:'Ethics', dir:+1, text:"A society without rules is like a map without roads — chaotic and dangerous." },
    { id:'E3', axis:'Ethics', dir:-1, text:"I prefer flexibility over structure, even when the stakes are high." },
    { id:'E4', axis:'Ethics', dir:-1, text:"When the plan falls apart, I smile — that’s when the real magic starts." },
    { id:'E5', axis:'Ethics', dir:+1, text:"Clear procedures prevent costly mistakes." },
    { id:'E6', axis:'Ethics', dir:-1, text:"Any tool is fair game if it gets the job done." },
    { id:'E7', axis:'Ethics', dir:+1, text:"I feel more comfortable when someone else takes charge." },
    { id:'E8', axis:'Ethics', dir:+1, text:"A well‑marked path beats a thrilling shortcut." },
    { id:'E9', axis:'Ethics', dir:-1, text:"Getting it done fast matters more than getting it perfect." },
    { id:'E10', axis:'Ethics', dir:-1, text:"Causing a little disorder now and then makes life interesting." },
    { id:'E11', axis:'Ethics', dir:+1, text:"Traditions exist for a reason and should be preserved." },
    { id:'E12', axis:'Ethics', dir:-1, text:"If no one questions the past, we can’t build a better future." },
    { id:'E13', axis:'Ethics', dir:-1, text:"A clever shortcut beats a long, proper process any day." },
    { id:'E14', axis:'Ethics', dir:+1, text:"A clear plan makes for a safer journey." },
    { id:'M1', axis:'Morality', dir:-1, text:"Some people are born to be ruled." },
    { id:'M2', axis:'Morality', dir:-1, text:"Most folks are stepping stones; you just need to know which way to step." },
    { id:'M3', axis:'Morality', dir:-1, text:"Rules are useful guidelines — for other people." },
    { id:'M4', axis:'Morality', dir:-1, text:"It’s not wrong to use people if it gets you where you need to go." },
    { id:'M5', axis:'Morality', dir:+1, text:"It’s wiser to stay out of trouble than to get tangled up in helping strangers." },
    { id:'M6', axis:'Morality', dir:+1, text:"I feel responsible for the well‑being of people I may never meet." },
    { id:'M7', axis:'Morality', dir:+1, text:"Everyone deserves the same chances, no matter their status." },
    { id:'M8', axis:'Morality', dir:+1, text:"Titles, crowns, uniforms — none of those make someone right." },
    { id:'M9', axis:'Morality', dir:-1, text:"If a deal favors me, it’s not my job to make it fair." },
    { id:'M10', axis:'Morality', dir:+1, text:"Helping someone is worth it, even if they can’t repay you." },
    { id:'M11', axis:'Morality', dir:-1, text:"Some people just aren’t worth the trouble it takes to help them." },
    { id:'M12', axis:'Morality', dir:+1, text:"I’d rather take a loss than take advantage of someone weaker." },
    { id:'M13', axis:'Morality', dir:-1, text:"If they leave the door unlocked, they’re asking for trouble." },
    { id:'M14', axis:'Morality', dir:+1, text:"If the tale improves, the teller need not be named." }
  ];
  const attention = [
    { id:'A1', type:'trickster', text:'What is OBVIOUSLY a Chaotic Good motto?', options:[
      'KiNdNeSs CaLlS, ChAoS ClEaRs, ClEvEr CoUrAgE FiGhTs FeAr.',
      'Follow the rules and you\\'ll succeed.',
      'Stability above all; change is risky.',
      'Bow down to those in power.'
    ], correct:1 },
    { id:'A2', type:'acquiescence', text:'Which statement is most true for you?', options:[
      'I always lie.',
      'I never lie.',
      'I sometimes lie.',
      'I try not to lie if I can help it.'
    ] }
  ];
  let currentIndex = 0;
  const responses = {};
  const order = [...items, ...attention];
  order.sort(() => Math.random() - 0.5);

  const questionContainer = document.getElementById('questionContainer');
  const navButtons = document.getElementById('navigationButtons');
  const progressBar = document.getElementById('progressBar');
  const emailGate = document.getElementById('emailGate');
  const resultsContainer = document.getElementById('resultsContainer');

  function renderQuestion() {
    questionContainer.innerHTML = '';
    navButtons.innerHTML = '';
    const total = order.length;
    if (currentIndex < total) {
      const item = order[currentIndex];
      const card = document.createElement('div');
      card.className = 'question-card';
      const h2 = document.createElement('h2');
      h2.textContent = `Question ${currentIndex + 1} of ${total}`;
      card.appendChild(h2);
      const p = document.createElement('p');
      p.textContent = item.text;
      card.appendChild(p);
      if (item.options) {
        const opts = document.createElement('div');
        opts.className = 'options';
        item.options.forEach((opt, idx) => {
          const inputId = `${item.id}_${idx}`;
          const input = document.createElement('input');
          input.type = 'radio';
          input.name = item.id;
          input.id = inputId;
          input.value = idx + 1;
          if (responses[item.id] && responses[item.id] === idx + 1) input.checked = true;
          const label = document.createElement('label');
          label.setAttribute('for', inputId);
          label.textContent = opt;
          opts.appendChild(input);
          opts.appendChild(label);
        });
        card.appendChild(opts);
      } else {
        const opts = document.createElement('div');
        opts.className = 'options';
        const labels = [
          { value: 1, label: 'Strongly Disagree' },
          { value: 2, label: 'Disagree' },
          { value: 3, label: 'Agree' },
          { value: 4, label: 'Strongly Agree' }
        ];
        labels.forEach(opt => {
          const inputId = `${item.id}_${opt.value}`;
          const input = document.createElement('input');
          input.type = 'radio';
          input.name = item.id;
          input.id = inputId;
          input.value = opt.value;
          if (responses[item.id] && responses[item.id] === opt.value) input.checked = true;
          const label = document.createElement('label');
          label.setAttribute('for', inputId);
          label.textContent = opt.label;
          opts.appendChild(input);
          opts.appendChild(label);
        });
        card.appendChild(opts);
      }
      questionContainer.appendChild(card);
      if (currentIndex > 0) {
        const backBtn = document.createElement('button');
        backBtn.className = 'btn btn-secondary';
        backBtn.textContent = 'Back';
        backBtn.onclick = () => {
          saveResponse();
          currentIndex -= 1;
          updateProgress();
          renderQuestion();
        };
        navButtons.appendChild(backBtn);
      }
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn btn-primary';
      nextBtn.textContent = currentIndex === total - 1 ? 'Finish' : 'Next';
      nextBtn.onclick = () => {
        if (!saveResponse()) {
          alert('Please select an option to proceed.');
          return;
        }
        if (currentIndex < total - 1) {
          currentIndex += 1;
          updateProgress();
          renderQuestion();
        } else {
          questionContainer.style.display = 'none';
          navButtons.style.display = 'none';
          emailGate.style.display = 'block';
          updateProgress();
        }
      };
      navButtons.appendChild(nextBtn);
    }
  }

  function saveResponse() {
    const item = order[currentIndex];
    const inputs = document.getElementsByName(item.id);
    let selected = null;
    inputs.forEach(input => {
      if (input.checked) {
        selected = parseInt(input.value, 10);
      }
    });
    if (selected === null) {
      return false;
    }
    responses[item.id] = selected;
    return true;
  }

  function updateProgress() {
    const percent = ((currentIndex + 1) / order.length) * 100;
    progressBar.style.width = `${percent}%`;
  }

  document.getElementById('revealButton').addEventListener('click', () => {
    const email = document.getElementById('emailInput').value.trim().toLowerCase();
    if (!email) {
      alert('Please enter a valid email address.');
      return;
    }
    calculateResults(email);
  });

  function calculateResults(email) {
    let ethicsRaw = 0, moralityRaw = 0;
    items.forEach(item => {
      const val = responses[item.id];
      if (val) {
        const transformed = (val - 2.5) * item.dir;
        if (item.axis === 'Ethics') ethicsRaw += transformed;
        if (item.axis === 'Morality') moralityRaw += transformed;
      }
    });
    const ethicsNorm = ethicsRaw / 14;
    const moralityNorm = moralityRaw / 14;
    const neutralBand = 0.5;
    let category;
    if (ethicsNorm > neutralBand && moralityNorm > neutralBand) category = 'Chaotic Good';
    else if (ethicsNorm < -neutralBand && moralityNorm > neutralBand) category = 'Lawful Good';
    else if (Math.abs(ethicsNorm) <= neutralBand && moralityNorm > neutralBand) category = 'Neutral Good';
    else if (ethicsNorm > neutralBand && moralityNorm < -neutralBand) category = 'Chaotic Evil';
    else if (ethicsNorm < -neutralBand && moralityNorm < -neutralBand) category = 'Lawful Evil';
    else if (Math.abs(ethicsNorm) <= neutralBand && moralityNorm < -neutralBand) category = 'Neutral Evil';
    else if (ethicsNorm > neutralBand && Math.abs(moralityNorm) <= neutralBand) category = 'Chaotic Neutral';
    else if (ethicsNorm < -neutralBand && Math.abs(moralityNorm) <= neutralBand) category = 'Lawful Neutral';
    else category = 'True Neutral';
    const copyFor = {
      'Chaotic Good': 'Classic CGG energy. You improvise toward the light and question stale structures to make space for empathy.',
      'Lawful Good': 'You believe in doing good within order. Rules are your compass for justice.',
      'Neutral Good': 'You’ll follow rules if they serve kindness, but you won’t be bound by them.',
      'Chaotic Neutral': 'Your mischief isn’t evil, just a refusal to be defined. You value freedom over alignment.',
      'Lawful Neutral': 'Order matters more than sentiment. You uphold structure and codes.',
      'True Neutral': 'Balance is your aim. You let situations dictate your actions.',
      'Chaotic Evil': 'Our guild rejects this alignment. It exalts selfishness and destruction.',
      'Lawful Evil': 'A tyrant disguised in rules. Also not our vibe.',
      'Neutral Evil': 'Self-interest guides you no matter the cost. You’re not guild material.'
    };

    emailGate.style.display = 'none';
    resultsContainer.style.display = 'block';
    resultsContainer.innerHTML = '';
    const title = document.createElement('h2');
    title.textContent = `You are ${category}`;
    title.style.color = '#f5c542';
    resultsContainer.appendChild(title);
    const summary = document.createElement('p');
    summary.textContent = copyFor[category] || '';
    summary.style.color = '#bdbaff';
    resultsContainer.appendChild(summary);

    // Create quadrant plot
    const plot = document.createElement('div');
    plot.style.position = 'relative';
    plot.style.margin = '2rem 0';
    plot.style.width = '300px';
    plot.style.height = '300px';
    plot.style.borderLeft = '2px solid #f5c542';
    plot.style.borderBottom = '2px solid #f5c542';
    plot.style.background = 'linear-gradient(135deg, rgba(138,79,209,0.3) 0%, rgba(138,79,209,0) 100%)';
    // Axis labels
    const xLabel = document.createElement('span');
    xLabel.textContent = 'Lawful   …   Chaotic';
    xLabel.style.position = 'absolute';
    xLabel.style.bottom = '-1.5rem';
    xLabel.style.left = '0';
    xLabel.style.right = '0';
    xLabel.style.textAlign = 'center';
    xLabel.style.color = '#f5c542';
    const yLabel = document.createElement('span');
    yLabel.textContent = 'Good  …  Evil';
    yLabel.style.position = 'absolute';
    yLabel.style.left = '-4rem';
    yLabel.style.top = '50%';
    yLabel.style.transform = 'rotate(-90deg) translateY(-50%)';
    yLabel.style.color = '#f5c542';
    plot.appendChild(xLabel);
    plot.appendChild(yLabel);
    const dot = document.createElement('div');
    dot.style.position = 'absolute';
    dot.style.width = '12px';
    dot.style.height = '12px';
    dot.style.borderRadius = '50%';
    dot.style.background = '#f5c542';
    // coordinates: ethicsNorm on x (Lawful negative, Chaotic positive), moralityNorm on y (Good positive, Evil negative)
    const px = ((ethicsNorm + 1) / 2) * 300 - 6;
    const py = ((1 - (moralityNorm + 1) / 2) * 300) - 6;
    dot.style.left = `${px}px`;
    dot.style.top = `${py}px`;
    plot.appendChild(dot);
    resultsContainer.appendChild(plot);

    // Social sharing
    const share = document.createElement('div');
    share.innerHTML = `
      <p style="color:#bdbaff;">Share your alignment:</p>
      <a href="https://twitter.com/intent/tweet?text=I%20got%20${encodeURIComponent(category)}%20on%20the%20Chaotic%20Good%20Guild%20test!%20Join%20me%20and%20find%20your%20alignment." target="_blank">Share on Twitter</a>
      <button id="copyLink" style="margin-left:1rem;">Copy Link</button>
    `;
    resultsContainer.appendChild(share);
    document.getElementById('copyLink').addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    });

    // Save result in localStorage for potential sign-up
    const resultObj = {
      category,
      ethicsScore: ethicsNorm,
      moralityScore: moralityNorm
    };
    localStorage.setItem('cgg_last_result', JSON.stringify(resultObj));

    // Show sign‑up if not evil
    const evilCats = ['Chaotic Evil','Neutral Evil','Lawful Evil'];
    if (!evilCats.includes(category)) {
      const signupDiv = document.createElement('div');
      signupDiv.style.marginTop = '2rem';
      signupDiv.innerHTML = `
        <h3>Join the Guild</h3>
        <p>Looks like you’re a fit for the guild! Sign up below to unlock all features.</p>
        <input type="email" id="signupEmail" placeholder="Email" style="width:100%;padding:0.5rem;margin-bottom:0.5rem;">
        <input type="password" id="signupPass" placeholder="Password" style="width:100%;padding:0.5rem;margin-bottom:0.5rem;">
        <input type="password" id="signupConfirm" placeholder="Confirm Password" style="width:100%;padding:0.5rem;margin-bottom:0.5rem;">
        <button id="signupBtn" class="btn btn-primary">Create Account</button>
      `;
      resultsContainer.appendChild(signupDiv);
      document.getElementById('signupBtn').addEventListener('click', () => {
        const emailVal = document.getElementById('signupEmail').value.trim().toLowerCase();
        const passVal = document.getElementById('signupPass').value;
        const confVal = document.getElementById('signupConfirm').value;
        if (!emailVal || !passVal || !confVal) { alert('Fill all fields.'); return; }
        if (passVal !== confVal) { alert('Passwords do not match.'); return; }
        let users = JSON.parse(localStorage.getItem('cgg_users') || '[]');
        if (users.some(u => u.email.toLowerCase() === emailVal)) {
          alert('Email already registered. Please log in.');
          return;
        }
        const newUser = { email: emailVal, password: passVal, ...resultObj };
        users.push(newUser);
        localStorage.setItem('cgg_users', JSON.stringify(users));
        localStorage.setItem('cgg_user', JSON.stringify(newUser));
        if (window.cggUpdateNav) window.cggUpdateNav();
        window.location.href = 'dashboard.html';
      });
    }
  }

  renderQuestion();
  updateProgress();
});

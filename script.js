// ==================== Data & Constants ====================
const semesterOneSubjects = [
  { name: 'Applied Physics / Basics of Mechanical & Automation Engg', credits: 3 },
  { name: 'Basics of Electrical Engg / Basics of Electronics Engg', credits: 3 },
  { name: 'Fundamentals of Linear Algebra & Statistics', credits: 3 },
  { name: 'Programming in C++', credits: 3 },
  { name: 'Environment & Sustainability / Soft Skills', credits: 2 },
  { name: 'Essentials of AI / Design Thinking', credits: 2 },
  { name: 'Physics Lab / Professional Communication Lab', credits: 1 },
  { name: 'Programming Lab in C++', credits: 1 },
  { name: 'CAD Lab / Digital Manufacturing Lab', credits: 1 },
  { name: 'Web Designing Workshop-1', credits: 2 },
  { name: 'Holistic Skill & Innovation-I', credits: 1 },
  { name: 'Basic Electrical Engg Lab / Electronics Workshop', credits: 1 },
];

const totalCreditsSem1 = 23;
const state = {
  marks: new Array(semesterOneSubjects.length).fill(''),
  cgpaSgpas: []
};

// ==================== Utility ====================
function convertMarksToGrade(mark) {
  if (mark >= 90) return { grade: 'O', point: 10 };
  if (mark >= 80) return { grade: 'A+', point: 9 };
  if (mark >= 70) return { grade: 'A', point: 8 };
  if (mark >= 60) return { grade: 'B+', point: 7 };
  if (mark >= 50) return { grade: 'B', point: 6 };
  if (mark >= 40) return { grade: 'C', point: 5 };
  return { grade: 'F', point: 0 };
}

function classifyScore(score, hasFail = false) {
  if (hasFail) return 'Fail';
  if (score >= 8.5) return 'Honors';
  if (score >= 7) return 'First Division';
  if (score >= 6) return 'Second Division';
  return 'Pass';
}

// ==================== UI Refs ====================
const subjectsContainer = document.getElementById('subjectsContainer');
const semesterSelect = document.getElementById('semesterSelect');
const sgpaValueEl = document.getElementById('sgpaValue');
const sgpaClassEl = document.getElementById('sgpaClass');
const sgpaProgressEl = document.getElementById('sgpaProgress');
const resetBtn = document.getElementById('resetBtn');
const saveBtn = document.getElementById('saveBtn');
const pdfBtn = document.getElementById('pdfBtn');
const addSgpaBtn = document.getElementById('addSgpaBtn');
const semesterSgpaInput = document.getElementById('semesterSgpaInput');
const cgpaList = document.getElementById('cgpaList');
const cgpaValueEl = document.getElementById('cgpaValue');
const cgpaDivisionEl = document.getElementById('cgpaDivision');
const themeToggle = document.getElementById('themeToggle');

// ==================== Render ====================
function renderSubjects() {
  const semester = Number(semesterSelect.value);
  subjectsContainer.innerHTML = '';

  if (semester !== 1) {
    subjectsContainer.innerHTML = '<p>This demo currently auto-loads ABES Semester 1 (23 credits) as requested.</p>';
    return;
  }

  semesterOneSubjects.forEach((subject, index) => {
    const card = document.createElement('article');
    card.className = 'subject-card';
    card.innerHTML = `
      <h4>${subject.name}</h4>
      <div class="meta">Credits: ${subject.credits}</div>
      <input type="number" min="0" max="100" placeholder="Enter marks (0-100)" value="${state.marks[index]}" data-index="${index}" />
      <div class="grade-chip" id="grade-${index}">Grade: -</div>
    `;
    subjectsContainer.appendChild(card);
  });

  subjectsContainer.querySelectorAll('input').forEach((input) => {
    input.addEventListener('input', onMarksInput);
  });
}

function onMarksInput(e) {
  const index = Number(e.target.dataset.index);
  let value = e.target.value;

  if (value === '') {
    state.marks[index] = '';
    calculateSgpa();
    return;
  }

  const numeric = Number(value);
  const clamped = Math.max(0, Math.min(100, numeric));
  if (numeric !== clamped) e.target.value = clamped;

  state.marks[index] = clamped;
  calculateSgpa();
}

// ==================== SGPA/CGPA ====================
function calculateSgpa() {
  let weighted = 0;
  let hasFail = false;

  semesterOneSubjects.forEach((subject, index) => {
    const mark = state.marks[index];
    const gradeEl = document.getElementById(`grade-${index}`);

    if (mark === '') {
      if (gradeEl) gradeEl.textContent = 'Grade: -';
      return;
    }

    const { grade, point } = convertMarksToGrade(Number(mark));
    if (gradeEl) gradeEl.textContent = `Grade: ${grade} (${point})`;
    if (point === 0) hasFail = true;
    weighted += subject.credits * point;
  });

  const sgpa = weighted / totalCreditsSem1;
  animateNumber(sgpaValueEl, sgpa);
  const classification = classifyScore(sgpa, hasFail);
  sgpaClassEl.textContent = classification;
  sgpaClassEl.classList.toggle('fail', classification === 'Fail');
  sgpaProgressEl.style.width = `${Math.max(0, Math.min(100, (sgpa / 10) * 100))}%`;
}

function animateNumber(el, target) {
  const start = Number(el.textContent) || 0;
  const delta = target - start;
  const duration = 250;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = (start + delta * progress).toFixed(2);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function refreshCgpaUI() {
  cgpaList.innerHTML = '';
  state.cgpaSgpas.forEach((value, idx) => {
    const li = document.createElement('li');
    li.textContent = `Semester ${idx + 1}: ${value.toFixed(2)}`;
    cgpaList.appendChild(li);
  });

  if (!state.cgpaSgpas.length) {
    cgpaValueEl.textContent = '0.00';
    cgpaDivisionEl.textContent = 'Pass';
    return;
  }

  const cgpa = state.cgpaSgpas.reduce((a, b) => a + b, 0) / state.cgpaSgpas.length;
  cgpaValueEl.textContent = cgpa.toFixed(2);
  cgpaDivisionEl.textContent = classifyScore(cgpa);
}

// ==================== Persistence / Export ====================
function saveToLocalStorage() {
  const payload = {
    branch: document.getElementById('branchSelect').value,
    semester: semesterSelect.value,
    marks: state.marks,
    sgpa: sgpaValueEl.textContent,
    sgpaClass: sgpaClassEl.textContent,
    cgpaSgpas: state.cgpaSgpas,
  };
  localStorage.setItem('abesSgpaData', JSON.stringify(payload));
  alert('Result saved locally.');
}

function restoreFromLocalStorage() {
  const raw = localStorage.getItem('abesSgpaData');
  if (!raw) return;

  try {
    const data = JSON.parse(raw);
    document.getElementById('branchSelect').value = data.branch || 'CSE';
    semesterSelect.value = data.semester || '1';
    state.marks = Array.isArray(data.marks) ? data.marks : state.marks;
    state.cgpaSgpas = Array.isArray(data.cgpaSgpas) ? data.cgpaSgpas : [];
  } catch {
    // no-op: ignore corrupted storage
  }
}

function downloadPdf() {
  if (!window.jspdf) {
    alert('PDF library is still loading. Please try again.');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('ABES Autonomous SGPA & CGPA Report', 14, 18);
  doc.setFontSize(11);
  doc.text('Developed by Rohit Dixit', 14, 26);
  doc.text(`Branch: ${document.getElementById('branchSelect').value}`, 14, 34);
  doc.text(`Semester: ${semesterSelect.value}`, 14, 42);
  doc.text(`SGPA: ${sgpaValueEl.textContent} (${sgpaClassEl.textContent})`, 14, 50);
  doc.text(`CGPA: ${cgpaValueEl.textContent} (${cgpaDivisionEl.textContent})`, 14, 58);
  doc.save('abes-sgpa-cgpa-result.pdf');
}

function resetAll() {
  state.marks = new Array(semesterOneSubjects.length).fill('');
  state.cgpaSgpas = [];
  renderSubjects();
  calculateSgpa();
  refreshCgpaUI();
}

function initializeTheme() {
  const savedTheme = localStorage.getItem('abesTheme') || 'light';
  document.body.classList.toggle('dark', savedTheme === 'dark');
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

// ==================== Events ====================
semesterSelect.addEventListener('change', () => {
  renderSubjects();
  calculateSgpa();
});

resetBtn.addEventListener('click', resetAll);
saveBtn.addEventListener('click', saveToLocalStorage);
pdfBtn.addEventListener('click', downloadPdf);

addSgpaBtn.addEventListener('click', () => {
  const value = Number(semesterSgpaInput.value);
  if (Number.isNaN(value) || value < 0 || value > 10) {
    alert('Please enter SGPA between 0 and 10.');
    return;
  }
  state.cgpaSgpas.push(value);
  semesterSgpaInput.value = '';
  refreshCgpaUI();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('abesTheme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// ==================== Boot ====================
restoreFromLocalStorage();
initializeTheme();
renderSubjects();
calculateSgpa();
refreshCgpaUI();

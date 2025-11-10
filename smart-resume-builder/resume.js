// load resume data and render based on selected template
const resumeData = JSON.parse(localStorage.getItem('resumeData') || '{}');
const template = resumeData.template || localStorage.getItem('selectedTemplate') || 'modern';

// helper to create skill pills
function renderSkills(skillsStr) {
  if (!skillsStr) return '';
  const arr = skillsStr.split(',').map(s=>s.trim()).filter(Boolean);
  return arr.map(s=>`<span class="skill-pill">${s}</span>`).join(' ');
}

// build resume HTML based on template
const preview = document.getElementById('resumePreview');
if (!preview) {
  console.error('No preview element');
} else {
  if (template === 'modern') {
    preview.className = 'resume modern';
    preview.innerHTML = `
      <div class="left">
        <img class="profile-pic" src="${resumeData.photo || 'https://via.placeholder.com/300x200?text=Photo'}" alt="Photo">
        <h3 class="name">${resumeData.name || 'Your Name'}</h3>
        <div class="contact">${resumeData.email || ''} • ${resumeData.phone || ''}</div>
        <hr>
        <div class="section-title">Skills</div>
        <div>${renderSkills(resumeData.skills)}</div>
        <div class="section-title">Languages</div>
        <div class="kv">${(resumeData.languages || '')}</div>
      </div>
      <div class="right">
        <h2 class="name">${resumeData.name || 'Your Name'}</h2>
        <div class="contact">${resumeData.location || ''} • ${resumeData.course || ''}</div>
        <div class="section-title">Summary</div>
        <div class="kv">${resumeData.summary || 'Professional summary...'}</div>
        <div class="section-title">Experience</div>
        <div class="kv">${resumeData.experience || 'No experience added.'}</div>
        <div class="section-title">Projects</div>
        <div class="kv">${resumeData.projects || 'Projects (if any)...'}</div>
      </div>
    `;
  } else if (template === 'elegant') {
    preview.className = 'resume elegant';
    preview.innerHTML = `
      <div>
        <h2 class="name">${resumeData.name || 'Your Name'}</h2>
        <div class="meta">${resumeData.email || ''} • ${resumeData.phone || ''} • ${resumeData.location || ''}</div>
        <div class="section-title">Summary</div>
        <div class="kv">${resumeData.summary || ''}</div>
        <div class="section-title">Skills</div>
        <div>${renderSkills(resumeData.skills)}</div>
        <div class="section-title">Experience</div>
        <div class="kv">${resumeData.experience || ''}</div>
        <div class="section-title">Projects</div>
        <div class="kv">${resumeData.projects || ''}</div>
      </div>
    `;
  } else {
    preview.className = 'resume creative';
    preview.innerHTML = `
      <div class="accent"></div>
      <h2 class="name">${resumeData.name || 'Your Name'}</h2>
      <div class="contact">${resumeData.email || ''} • ${resumeData.phone || ''}</div>
      <div class="section-title">Summary</div>
      <div class="kv">${resumeData.summary || ''}</div>
      <div class="section-title">Skills</div>
      <div>${renderSkills(resumeData.skills)}</div>
      <div class="section-title">Experience</div>
      <div class="kv">${resumeData.experience || ''}</div>
      <div class="section-title">Projects</div>
      <div class="kv">${resumeData.projects || ''}</div>
    `;
  }
}

// Download PDF
document.getElementById('downloadPdf').addEventListener('click', ()=>{
  const el = document.getElementById('resumePreview');
  const opt = {
    margin:       0.2,
    filename:     `${(resumeData.name || 'resume').replace(/\s+/g,'_').toLowerCase()}.pdf`,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(el).save();
});

// Edit button
document.getElementById('editBtn').addEventListener('click', ()=>{
  window.location.href = 'form.html';
});

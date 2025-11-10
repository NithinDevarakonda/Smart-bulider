// Read selected template from query or localStorage
const params = new URLSearchParams(window.location.search);
const templateFromQuery = params.get('template');
if (templateFromQuery) localStorage.setItem('selectedTemplate', templateFromQuery);

document.getElementById('sel').textContent = localStorage.getItem('selectedTemplate') || 'none';

// Suggestions DB
const suggestions = {
  bca: {
    summaries: [
      "Passionate BCA student focused on web development and software engineering.",
      "Driven BCA student with hands-on experience in HTML, CSS and JavaScript projects.",
      "Enthusiastic programmer and problem solver pursuing opportunities in frontend development.",
      "BCA undergraduate eager to learn full-stack development and contribute to real-world projects.",
      "Detail-oriented BCA student with strong debugging and algorithmic skills."
    ],
    skills: ["HTML","CSS","JavaScript","React","Git","DBMS","Problem Solving","Linux"]
  },
  bba: {
    summaries: [
      "Motivated BBA student interested in marketing, management and business strategy.",
      "BBA undergraduate with strong communication and leadership abilities.",
      "Focused on learning business analytics and practical marketing strategies.",
      "Team-oriented BBA student with internship experience in sales and operations.",
      "Aspiring business analyst with solid Excel and presentation skills."
    ],
    skills: ["Communication","MS Excel","Marketing","Leadership","Sales","Presentation","Finance Basics","Teamwork"]
  },
  btech: {
    summaries: [
      "Dedicated engineering student with strong foundations in programming and systems.",
      "B.Tech student skilled in C/C++, data structures and problem solving.",
      "Engineer-in-training with hands-on experience in projects and lab work.",
      "Seeking internships in software development and embedded systems.",
      "Strong academic record and teamwork experience on technical projects."
    ],
    skills: ["C/C++","Data Structures","Algorithms","Java","Git","Linux","Embedded Systems","Problem Solving"]
  },
  mtech: {
    summaries: [
      "M.Tech student specializing in advanced computing and research.",
      "Research-focused M.Tech candidate with experience in projects and simulations.",
      "Graduate student with strong analytical and modeling skills.",
      "Interested in high-performance computing and system design.",
      "Skilled in experiments, reports, and technical documentation."
    ],
    skills: ["Research","MATLAB","Python","Modeling","Data Analysis","Simulation","Technical Writing","Algorithms"]
  },
  mba: {
    summaries: [
      "Ambitious MBA student focused on strategy, operations and analytics.",
      "MBA candidate with practical project experience in market research and strategy.",
      "Business-minded with skills in Excel, finance basics and team leadership.",
      "Aspiring consultant with problem-solving and presentation strengths.",
      "Driven to apply analytical frameworks to real business problems."
    ],
    skills: ["Strategic Thinking","Excel","Finance Basics","Communication","Leadership","Business Analysis","Presentation","Research"]
  },
  other: {
    summaries: [
      "Enthusiastic and quick learner eager to gain practical experience.",
      "Adaptable student with strong communication and basic technical skills.",
      "Student with a passion for growth and real-world learning.",
      "Motivated individual with strong teamwork and planning capabilities.",
      "Open to internships and entry-level roles to build skills."
    ],
    skills: ["Communication","Adaptability","Quick Learner","Teamwork","Problem Solving","Time Management","Basic Computer Skills","Presentation"]
  }
};

// helper to pick random summary from course
function suggestForCourse() {
  const course = document.getElementById('course').value || 'other';
  const data = suggestions[course] || suggestions.other;
  const randIndex = Math.floor(Math.random() * data.summaries.length);
  document.getElementById('summary').value = data.summaries[randIndex];
  document.getElementById('skills').value = data.skills.slice(0,6).join(', ');
}

// buttons
document.getElementById('suggestBtn').addEventListener('click', suggestForCourse);

document.getElementById('generateBtn').addEventListener('click', () => {
  // save minimal preview and scroll
  saveFormToLocalStorage();
  window.location.href = 'resume.html';
});

document.getElementById('submitBtn').addEventListener('click', () => {
  saveFormToLocalStorage();
  // go to resume
  window.location.href = 'resume.html';
});

function saveFormToLocalStorage() {
  const data = {
    template: localStorage.getItem('selectedTemplate') || 'modern',
    name: document.getElementById('name').value || '',
    email: document.getElementById('email').value || '',
    phone: document.getElementById('phone').value || '',
    location: document.getElementById('location').value || '',
    course: document.getElementById('course').value || '',
    summary: document.getElementById('summary').value || '',
    skills: document.getElementById('skills').value || '',
    experience: document.getElementById('experience').value || '',
    languages: document.getElementById('languages').value || '',
    projects: document.getElementById('projects').value || ''
  };

  // handle photo file (read as dataURL)
  const photoEl = document.getElementById('photo');
  if (photoEl && photoEl.files && photoEl.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      data.photo = e.target.result;
      localStorage.setItem('resumeData', JSON.stringify(data));
      // continue
      // remain on page or redirect handled by caller
    };
    reader.readAsDataURL(photoEl.files[0]);
  } else {
    // no photo
    localStorage.setItem('resumeData', JSON.stringify(data));
  }
}

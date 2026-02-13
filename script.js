/*
  script.js
  Handles small interactive behaviors: filling skills, contact submit, mobile nav toggle.
*/

// User-provided data (collected earlier)
const user = {
  fullName: 'Veera Bhadra Sai Charan',
  email: 'veerabhadrasaicharan84@gmail.com',
  college: 'Nit Patna',
  roll: '2506116',
  branch: 'Computer Science and engineering',
  github: 'https://github.com/veerabhadrasaicharan',
  linkedin: '', // empty = not provided
  skills: ['HTML','C Language']
};

// Populate current year in footer
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();

  // Fill skills grid dynamically
  const grid = document.getElementById('skills-grid');
  user.skills.forEach(skill => {
    const node = document.createElement('div');
    node.className = 'skill card';
    node.innerHTML = `<h4>${skill}</h4><p>Experienced with ${skill} fundamentals and usage.</p>`;
    grid.appendChild(node);
  });

  // Set LinkedIn link text if provided
  const li = document.getElementById('linkedin-link');
  if(user.linkedin && user.linkedin.trim() !== ''){
    li.href = user.linkedin;
    li.textContent = user.linkedin.replace(/^https?:\/\//,'');
    li.target = '_blank';
  } else {
    li.removeAttribute('href');
    li.style.opacity = 0.7;
  }

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', ()=>{
    const isHidden = nav.style.display === '' || nav.style.display === 'none';
    nav.style.display = isHidden ? 'flex' : 'none';
    nav.style.flexDirection = 'column';
  });
});

// Contact form handler: opens user's mail client using mailto
function submitContact(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
  // Opens default mail client; user can replace with server endpoint if desired
  window.location.href = `mailto:${user.email}?subject=${subject}&body=${body}`;
}

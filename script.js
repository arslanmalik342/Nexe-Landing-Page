// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.getAttribute('href') !== '#') {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Services
const services = [
  { icon: "fa-wordpress", title: "WordPress Development", desc: "Custom themes, plugins & full websites" },
  { icon: "fa-mobile-alt", title: "Responsive Design", desc: "Mobile-first & pixel perfect design" },
  { icon: "fa-shopping-cart", title: "E-commerce Stores", desc: "WooCommerce & conversion focused stores" },
  { icon: "fa-chart-line", title: "SEO Optimization", desc: "Better ranking & more traffic" }
];

const servicesGrid = document.getElementById('services-grid');
services.forEach(service => {
  const card = document.createElement('div');
  card.className = 'service-card';
  card.innerHTML = `
    <i class="fas ${service.icon}" style="font-size: 2.8rem; color: #6366f1; margin-bottom: 20px;"></i>
    <h3>${service.title}</h3>
    <p>${service.desc}</p>
  `;
  servicesGrid.appendChild(card);
});

// Portfolio (Dummy Projects)
const projects = [
  { title: "LearnDash LMS Platform", category: "LMS" },
  { title: "Modern E-commerce Store", category: "E-commerce" },
  { title: "Corporate Business Website", category: "WordPress" },
  { title: "Coaching Membership Site", category: "Membership" }
];

const projectsGrid = document.getElementById('projects-grid');
projects.forEach(project => {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <img src="https://picsum.photos/id/${Math.floor(Math.random()*100)+1}/600/400" alt="${project.title}">
    <h3>${project.title}</h3>
    <p>${project.category}</p>
  `;
  projectsGrid.appendChild(card);
});

// Testimonials
const testimonials = [
  { name: "Ahmed Khan", role: "CEO, TechVision", text: "Arslan built an outstanding website that increased our leads by 3x!" },
  { name: "Sara Malik", role: "Coach & Trainer", text: "Best WordPress developer I've worked with. Highly professional." },
  { name: "Usman Raza", role: "E-commerce Owner", text: "My online store looks amazing and sales are up!" }
];

const testimonialsGrid = document.getElementById('testimonials-grid');
testimonials.forEach(t => {
  const div = document.createElement('div');
  div.className = 'testimonial';
  div.innerHTML = `<p>"${t.text}"</p><h4>${t.name}</h4><small>${t.role}</small>`;
  testimonialsGrid.appendChild(div);
});

// Form
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("✅ Thank you! I'll get back to you within 24 hours.");
  this.reset();
});


// Testimonials Data
const testimonialsData = [
  {
    name: "Ahmed Khan",
    role: "CEO, TechVision",
    image: "https://picsum.photos/id/64/60/60",
    text: "Arslan built a stunning website that increased our leads by over 300%. Professional, fast, and truly understands business needs.",
    stars: 5
  },
  {
    name: "Sara Malik",
    role: "Business Coach",
    image: "https://picsum.photos/id/65/60/60",
    text: "My online course website looks premium and professional. Sales increased significantly after the launch. Highly recommended!",
    stars: 5
  },
  {
    name: "Usman Raza",
    role: "E-commerce Owner",
    image: "https://picsum.photos/id/91/60/60",
    text: "Best WordPress developer I've ever worked with. My store is fast, beautiful, and converting really well.",
    stars: 5
  }
];

// Select the container
const testimonialsGrid = document.getElementById('testimonials-grid');

// Generate cards dynamically
testimonialsData.forEach(testimonial => {
  const card = document.createElement('div');
  card.className = 'testimonial-card';
  
  const starsHTML = '★'.repeat(testimonial.stars);

  card.innerHTML = `
    <div class="stars">${starsHTML}</div>
    <p class="testimonial-text">"${testimonial.text}"</p>
    
    <div class="client-info">
      <img src="${testimonial.image}" alt="${testimonial.name}">
      <div class="client-details">
        <h4>${testimonial.name}</h4>
        <p>${testimonial.role}</p>
      </div>
    </div>
  `;
  
  testimonialsGrid.appendChild(card);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
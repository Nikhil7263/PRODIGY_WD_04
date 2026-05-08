  // ── INIT GSAP ANIMATIONS ──────────────────────
function initAnimations() {
  
  // Reveal elements on scroll
  document.querySelectorAll('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Stats counter animation
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.floor(this.targets()[0].val) + '+'; }
        });
      }
    });
  });

  // Navbar background
  ScrollTrigger.create({
    start: 100,
    onUpdate: (self) => {
      const nav = document.getElementById('navbar');
      nav.style.boxShadow = self.progress > 0 ? '0 4px 40px rgba(0,0,0,0.06)' : 'none';
    }
  });
}


// ── PROJECT HOVER IMAGE ───────────────────────
const hoverImg = document.getElementById('proj-hover-img');
const hoverSrc = document.getElementById('proj-hover-src');

document.querySelectorAll('.project-item[data-img]').forEach(item => {
  item.addEventListener('mouseenter', () => {
    hoverSrc.src = item.dataset.img;
    hoverImg.classList.add('visible');
  });
  item.addEventListener('mouseleave', () => {
    hoverImg.classList.remove('visible');
  });
  item.addEventListener('mousemove', (e) => {
    const x = e.clientX + 24;
    const y = e.clientY - 90;
    hoverImg.style.left = x + 'px';
    hoverImg.style.top = y + 'px';
  });
});


// ── MOBILE MENU ───────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

window.addEventListener("load", () => {
  initAnimations() ;
});

const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {

  link.addEventListener('click', function(e) {

    e.preventDefault();

    const targetId = this.getAttribute('href');

    if(targetId === "#hero"){

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    } else {

      const target =
        document.querySelector(targetId);

      if(target){

        target.scrollIntoView({
          behavior: "smooth"
        });

      }

    }

  });

});

const themeBtn =
document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    themeBtn.innerHTML = "☀️";
  }else{
    themeBtn.innerHTML = "🌙";
  }

});
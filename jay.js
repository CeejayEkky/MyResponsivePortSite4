let mIcon = document.querySelector('#m-icon');
let navb = document.querySelector('.nbar');

mIcon.onclick = () => {
  mIcon.classList.toggle('bx-x');
  navb.classList.toggle('active')
}

const sects = document.querySelectorAll('section');
const navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sects.forEach(s => {
    let top = window.scrollY;
    let offset = s.offsetTop - 150;
    let height = s.offsetHeight;
    let id = s.getAttribute('id');

    if(top >= offset && top < offset + height){
      navlinks.forEach(links => {
        links.classList.remove('active');
        document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
      })
    }
  });

  const header = document.querySelector('.header');

  header.classList.toggle('sticky', window.scrollY > 100);

  mIcon.classList.remove('bx-x');
  navb.classList.remove('active')

}

ScrollReveal({ 
  reset: true,
  distance: '80px',
  duration: 2000,
  delay: 200
});

// from top
ScrollReveal().reveal('.h-tent, .heading', { origin: 'top' });

// from bottom
ScrollReveal().reveal('.h-img, .serve-box, .p-box, .cont form', { origin: 'bottom' });

// from left
ScrollReveal().reveal('.h-tent h1, .a-img', { origin: 'left' });

// from right
ScrollReveal().reveal('.h-tent p, .abt-tent', { origin: 'right' });



const typed = new Typed('.texton', {
    strings: ['a Full-Stack Developer', 'an App Developer', 'a Game Developer', 'a Content Creator', 'an AI Agent Developer', 'a Data Analyst'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});
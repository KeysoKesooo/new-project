let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let forest = document.getElementById('forest');
let text = document.getElementById('text');
let btn = document.getElementById('btn');
let rocks = document.getElementById('rocks');
let header = document.querySelector('header');

window.addEventListener('scroll',function(){
    let value = window.scrollY
    stars.style.left = value * 1 + 'px'
    moon.style.top = value * 1.05 + 'px'
    forest.style.top = value * 0.5 + 'px'
    rocks.style.top = value * 0 + 'px'
    text.style.marginTop = value * 1 + 'px'
    btn.style.marginTop = value * 1 + 'px'
    header.style.top = value * 0.5 + 'px'

})
 
const accordion = document.getElementsByClassName('contentBx');

for (i = 0; i<accordion.length; i++){
    accordion[i].addEventListener('click',function(){
        this.classList.toggle('active')
    })
}

// Display Mobile Menu
const mobileMenu = () => {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
  };
  
  menu.addEventListener('click', mobileMenu);

//  Close mobile Menu when clicking on a menu item
const hideMobileMenu = () => {
    const menuBars = document.querySelector('.is-active');
    if (window.innerWidth <= 768 && menuBars) {
      menu.classList.toggle('is-active');
      menuLinks.classList.remove('active');
    }
  };
  
  menuLinks.addEventListener('click', hideMobileMenu);
  navLogo.addEventListener('click', hideMobileMenu);  


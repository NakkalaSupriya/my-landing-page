const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav-menu');
menuBtn.addEventListener('click',()=>{nav.classList.toggle('show');menuBtn.classList.toggle('open');});

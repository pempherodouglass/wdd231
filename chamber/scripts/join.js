let menuBtn = document.getElementById('menu-button');
let nav = document.getElementById('primary-nav');

menuBtn.addEventListener('click', function () {
  nav.classList.toggle('open');
  if (nav.classList.contains('open')) {
    menuBtn.textContent = '✕';
  } else {
    menuBtn.textContent = '☰';
  }
});

let year = new Date().getFullYear();
document.getElementById('currentyear').textContent = year;
document.getElementById('lastModified').textContent = 'Last Modified: ' + document.lastModified;

let now = new Date();
document.getElementById('timestamp').value = now.toLocaleString();

let links = document.querySelectorAll('.info-link');
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener('click', function (e) {
    e.preventDefault();
    let modalName = this.getAttribute('data-modal');
    document.getElementById(modalName).showModal();
  });
}

let closeButtons = document.querySelectorAll('.close-btn');
for (let i = 0; i < closeButtons.length; i++) {
  closeButtons[i].addEventListener('click', function () {
    this.parentElement.close();
  });
}

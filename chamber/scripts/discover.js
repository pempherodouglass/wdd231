import { places } from '../data/discover.mjs';

// mobile navigation toggle
const menuButton = document.querySelector('#menu-button');
const primaryNav = document.querySelector('#primary-nav');

if (menuButton && primaryNav) {
    menuButton.addEventListener('click', () => {
        primaryNav.classList.toggle('open');
        const isOpen = primaryNav.classList.contains('open');
        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.textContent = isOpen ? '✕' : '☰';
    });
}

// footer year and last modified date
const yearSpan = document.querySelector('#currentyear');
const lastModified = document.querySelector('#lastModified');

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = `Last Modified: ${document.lastModified}`;
}

// visitor welcome message using localStorage
const visitorBanner = document.querySelector('#visitor-message');
const lastVisit = localStorage.getItem('discoverLastVisit');
const now = Date.now();
const msInDay = 86400000;

if (visitorBanner) {
    if (!lastVisit) {
        visitorBanner.textContent = 'Welcome! Let us know if you have any questions.';
    } else {
        const daysSince = Math.floor((now - Number(lastVisit)) / msInDay);
        if (daysSince < 1) {
            visitorBanner.textContent = 'Back so soon! Awesome!';
        } else if (daysSince === 1) {
            visitorBanner.textContent = 'You last visited 1 day ago.';
        } else {
            visitorBanner.textContent = `You last visited ${daysSince} days ago.`;
        }
    }
    localStorage.setItem('discoverLastVisit', now);
}

// build the 8 place cards
const gridContainer = document.querySelector('#discover-grid');

function displayPlaces(placesList) {
    placesList.forEach((place, index) => {
        const card = document.createElement('section');
        card.classList.add('discover-card', `card-${index + 1}`);

        const title = document.createElement('h2');
        title.textContent = place.name;

        const figure = document.createElement('figure');
        const img = document.createElement('img');
        img.src = place.image;
        img.alt = place.name;
        img.width = 300;
        img.height = 200;
        img.loading = 'lazy';
        figure.appendChild(img);

        const address = document.createElement('address');
        address.textContent = place.address;

        const desc = document.createElement('p');
        desc.textContent = place.description;

        const button = document.createElement('button');
        button.textContent = 'Learn More';
        button.type = 'button';

        card.appendChild(title);
        card.appendChild(figure);
        card.appendChild(address);
        card.appendChild(desc);
        card.appendChild(button);

        gridContainer.appendChild(card);
    });
}

displayPlaces(places);

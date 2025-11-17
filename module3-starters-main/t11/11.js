'use strict';

const section = document.getElementById('pictures'); 
const dialog = document.querySelector('dialog');
const dialogImg = dialog.querySelector('img');
const closeBtn = dialog.querySelector('span');

picArray.forEach(item => {
    const article = document.createElement('article');
    article.className = 'card';

    const h2 = document.createElement('h2');
    h2.textContent = item.title;

    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.src = item.image.medium;
    img.alt = item.title;

    const figcaption = document.createElement('figcaption');
    figcaption.textContent = item.caption;

    figure.appendChild(img);
    figure.appendChild(figcaption);

    const p = document.createElement('p');
    p.textContent = item.description;

    article.appendChild(h2);
    article.appendChild(figure);
    article.appendChild(p);

    section.appendChild(article);

    article.addEventListener('click', () => {
        dialogImg.src = item.image.large; 
        dialogImg.alt = item.title;       
        dialog.showModal();
    });
});

closeBtn.addEventListener('click', () => {
    dialog.close();
});

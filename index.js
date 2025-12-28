const menuToggle = document.getElementById('menuToggle');
const menuIcon = document.getElementById('menuIcon');
const navigation = document.getElementById('nav');
const overlay = document.getElementById('overlay');

const iconMenu = 'assets/icon-menu.svg';
const iconClose = 'assets/icon-menu-close.svg';

function checkScreenWidth() {
  if(window.innerWidth <= 900){
    menuToggle.style.display='block';
  } else {
    menuToggle.style.display='none';
    navigation.classList.remove('active');
    overlay.classList.remove('active');
    menuIcon.src = iconMenu;
  }
}

window.addEventListener('load', checkScreenWidth);
window.addEventListener('resize', checkScreenWidth);

menuToggle.addEventListener('click', ()=>{
  const isOpen = navigation.classList.toggle('active');
  overlay.classList.toggle('active', isOpen);
  menuIcon.src = isOpen ? iconClose : iconMenu;
});

overlay.addEventListener('click', ()=>{
  navigation.classList.remove('active');
  overlay.classList.remove('active');
  menuIcon.src = iconMenu;
});


function truncateAbout(maxHeight = 300) {
  const about = document.querySelector('.about');
  if (!about) return;

  const heading = about.querySelector('h2');
  const paragraph = about.querySelector('p');
  if (!paragraph) return;

  const fullText = paragraph.dataset.fullText || paragraph.textContent.trim();
  if (!paragraph.dataset.fullText) paragraph.dataset.fullText = fullText;

  // Remove any existing "Read more" link
  const existingLink = paragraph.nextElementSibling;
  if (existingLink && existingLink.classList.contains('read-more')) {
    existingLink.remove();
  }

  paragraph.style.maxHeight = 'none';
  paragraph.style.overflow = 'hidden';
  paragraph.textContent = fullText;

  if (paragraph.scrollHeight <= maxHeight) return;

  // Truncate without breaking words
  const words = fullText.split(' ');
  let truncatedText = '';
  paragraph.textContent = '';

  for (let i = 0; i < words.length; i++) {
    paragraph.textContent += words[i] + ' ';
    if (paragraph.scrollHeight > maxHeight) {
      paragraph.textContent = truncatedText.trim() + '…';
      break;
    }
    truncatedText = paragraph.textContent;
  }

  // Add "Read more" link
  let readMore = document.createElement('a');
  readMore.href = '#';
  readMore.textContent = 'Read more';
  readMore.classList.add('read-more');
  readMore.style.display = 'block';
  readMore.style.marginTop = '10px';
  readMore.style.color = 'var(--color-amber-flame)';
  readMore.style.fontWeight = 'bold';
  paragraph.after(readMore);

  let expanded = false;

  readMore.addEventListener('click', e => {
    e.preventDefault();
    if (!expanded) {
      paragraph.textContent = fullText;
      readMore.textContent = 'Show less';
      paragraph.after(readMore);
      paragraph.style.maxHeight = 'none';
      paragraph.style.overflow = 'visible';
    } else {
      paragraph.textContent = truncatedText.trim() + '…';
      readMore.textContent = 'Read more';
      paragraph.after(readMore);
      paragraph.style.maxHeight = maxHeight + 'px';
      paragraph.style.overflow = 'hidden';
    }
    expanded = !expanded;
  });

  paragraph.style.maxHeight = maxHeight + 'px';
  paragraph.style.overflow = 'hidden';
}

window.addEventListener('load', () => truncateAbout(300));
window.addEventListener('resize', () => truncateAbout(300));
const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);

function getData() {

    header.innerHTML = '<img src="img1.jpg" alt="">';

    title.innerHTML = 'Web Technologies';

    excerpt.innerHTML = 'Learning HTML, CSS and JavaScript';

    profile_img.innerHTML = '<img src="img3.jpg" alt="">';

    name.innerHTML = 'Student';

    date.innerHTML = '18 December 2026';

    animated_bgs.forEach((bg) =>
        bg.classList.remove('animated-bg')
    );

    animated_bg_texts.forEach((bg) =>
        bg.classList.remove('animated-bg-text')
    );
}

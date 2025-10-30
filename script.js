const arrowRight = document.querySelector('.project-box .navigation .arrow-right');
const arrowLeft = document.querySelector('.project-box .navigation .arrow-left');

let index = 0;

const activeProject = () => {
    const imgSlide = document.querySelector('.project-carousel .img-slide');
    const projectDetails = document.querySelectorAll('.project-detail');

    // slide movement
    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

    // update active project detail
    projectDetails.forEach(detail => detail.classList.remove('active'));
    projectDetails[index].classList.add('active');

    // Left arrow logic
    if (index === 0) {
        arrowLeft.classList.add('disabled');
    } else {
        arrowLeft.classList.remove('disabled');
    }

    // Right arrow logic
    if (index === 3) {
        arrowRight.classList.add('disabled');
    } else {
        arrowRight.classList.remove('disabled');
    }
};

// arrow click events
arrowRight.addEventListener('click', () => {
    if (index < 3) index++;
    activeProject();
});

arrowLeft.addEventListener('click', () => {
    if (index > 0) index--;
    activeProject();
});

// run once at start
activeProject();



//toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    // menuIcon.classList.toggle('bx-menu');
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


// scorll section 
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 80;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');



        if(top >= offset && top < offset + height) {
            //active navbar links
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
            // active section for animation on scroll
            sec.classList.add('show-animate');
        }
        // if want to use animation that repeats on scroll use this
        else {
            sec.classList.remove('show-animate');
        }

    });


    //sticky header 
    let header = document.querySelector('header');

    header.classList.toggle('sticky' , window.scrollY > 80);


    //remove toggle icon and navbar when click navbar links (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');


    //animation footer on scroll
    let footer = document.querySelector('footer');
    footer.classList.toggle('show-animate' , this.innerHeight + this.scrollY >= document.scrollingElement.scrollHeight);
};

// const aboutDescription = document.querySelector("about-description")

// console.log(aboutDescription)

// const aboutData = async () =>{
//     const response = await fetch("https://raw.githubusercontent.com/vasu-313/portfolio-data/refs/heads/main/about.json")
//     const data = await response.json()
//     console.log(data)
   
    
// }

// aboutData()
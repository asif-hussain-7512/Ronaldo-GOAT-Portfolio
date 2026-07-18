// =====================================
// Cristiano Ronaldo GOAT Portfolio
// script.js
// =====================================

// -------------------------------
// Sticky Navbar
// -------------------------------

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(0,0,0,0.92)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.5)";

    }

    else {

        header.style.background = "rgba(0,0,0,.55)";
        header.style.boxShadow = "none";

    }

});


// -------------------------------
// Smooth Scroll
// -------------------------------

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute('href'))
        .scrollIntoView({

            behavior:'smooth'

        });

    });

});


// -------------------------------
// Animated Statistics Counter
// -------------------------------

const counters = document.querySelectorAll(".counter");

const speed = 200;

const startCounter = () => {

    counters.forEach(counter=>{

        const update = ()=>{

            const target = +counter.getAttribute("data-target");

            const count = +counter.innerText;

            const increment = Math.ceil(target/speed);

            if(count<target){

                counter.innerText=count+increment;

                setTimeout(update,15);

            }

            else{

                counter.innerText=target;

            }

        };

        update();

    });

};

const statsSection=document.querySelector("#stats");

let counterStarted=false;

window.addEventListener("scroll",()=>{

    const position=statsSection.getBoundingClientRect().top;

    const screen=window.innerHeight;

    if(position<screen && !counterStarted){

        startCounter();

        counterStarted=true;

    }

});


// -------------------------------
// Active Navigation Link
// -------------------------------

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


// -------------------------------
// Back To Top Button
// -------------------------------

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


// -------------------------------
// Gallery Image Click
// -------------------------------

const galleryImages=document.querySelectorAll(".gallery img");

galleryImages.forEach(image=>{

    image.addEventListener("click",()=>{

        const overlay=document.createElement("div");

        overlay.style.position="fixed";
        overlay.style.top="0";
        overlay.style.left="0";
        overlay.style.width="100%";
        overlay.style.height="100%";
        overlay.style.background="rgba(0,0,0,.92)";
        overlay.style.display="flex";
        overlay.style.justifyContent="center";
        overlay.style.alignItems="center";
        overlay.style.zIndex="9999";

        const img=document.createElement("img");

        img.src=image.src;

        img.style.maxWidth="90%";
        img.style.maxHeight="90%";
        img.style.borderRadius="15px";
        img.style.boxShadow="0 0 30px rgba(255,215,0,.5)";

        overlay.appendChild(img);

        document.body.appendChild(overlay);

        overlay.addEventListener("click",()=>{

            overlay.remove();

        });

    });

});


// -------------------------------
// Scroll Reveal Animation
// -------------------------------

const revealElements=document.querySelectorAll(

".card,.achievement-card,.stat,.moment-card,.about-image,.about-text,.gallery img"

);

function reveal(){

    revealElements.forEach(el=>{

        const windowHeight=window.innerHeight;

        const revealTop=el.getBoundingClientRect().top;

        const revealPoint=120;

        if(revealTop<windowHeight-revealPoint){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


// -------------------------------
// Hero Button Animation
// -------------------------------

const heroBtn=document.querySelector(".btn");

heroBtn.addEventListener("mouseenter",()=>{

    heroBtn.style.transform="scale(1.08)";

});

heroBtn.addEventListener("mouseleave",()=>{

    heroBtn.style.transform="scale(1)";

});


// -------------------------------
// Console Message
// -------------------------------

console.log("Cristiano Ronaldo GOAT Portfolio Loaded Successfully!");
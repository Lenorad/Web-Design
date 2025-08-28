var closeBtn = document.getElementById("closeSidebar");
var sideBar = document.getElementById("sidebar");

function toggleSidebar() {
    if (closeBtn.style.display === "block") {
        closeBtn.classList.toggle("active");
        setTimeout(() => {
            closeBtn.style.display = "none";
            setTimeout(() => {
                sideBar.classList.toggle("active");
            }, 100)
        }, 300)
    } else {
        sideBar.classList.toggle("active");
        setTimeout(() => {
            closeBtn.style.display = "block";
            setTimeout(() => {
                closeBtn.classList.toggle("active");
            }, 200);
        }, 400)
    }
}

document.getElementById("toggleSidebar").addEventListener("click", toggleSidebar);
closeBtn.addEventListener("click", toggleSidebar);

// const tooltip = document.getElementsByClassName("tooltiptext")[0];
// const target = document.getElementById("img01");

// function display_tooltip(x, y) {
//     tooltip.style.opacity = 1;
//     tooltip.style.left = `${x}px`;
//     tooltip.style.top = `${y}px`;
// }

// target.addEventListener('mousemove', (e) => {
//     setTimeout( () => {
//         if (target.matches(":hover")) {
//             display_tooltip(e.pageX+5, e.pageY-23);
//         }
//     }, 1000);
// });

// target.addEventListener('mouseleave', () => {
//     tooltip.style.opacity = 0;
//     setTimeout(() => {
//         tooltip.style.opacity = 0;
//     }, 1000);
// });

try {
    var image01 = document.getElementById("modalImg01");
    try {
        var modal01 = document.getElementById("modal01");
        var modalImg01 = document.getElementById("imgsrc01");
        var close03 = document.getElementById("close01");
    }
    catch {

    }
    image01.onclick = () => {
        modal01.style.display = "block";
        modalImg01.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Vincent_Willem_van_Gogh_127.jpg/500px-Vincent_Willem_van_Gogh_127.jpg";
    }

    close01.onclick = () => {
        modal01.style.display = "none";
    }
}
catch {

}
try {
    var image02 = document.getElementById("modalImg02");
    try {
        var modal02 = document.getElementById("modal02");
        var modalImg02 = document.getElementById("imgsrc02");
        var close03 = document.getElementById("close02");
    }
    catch {

    }
    image02.onclick = () => {
        modal02.style.display = "block";
        modalImg02.src = "https://upload.wikimedia.org/wikipedia/en/thumb/1/1c/Pablo_Picasso%2C_1910%2C_Girl_with_a_Mandolin_%28Fanny_Tellier%29%2C_oil_on_canvas%2C_100.3_x_73.6_cm%2C_Museum_of_Modern_Art_New_York..jpg/500px-Pablo_Picasso%2C_1910%2C_Girl_with_a_Mandolin_%28Fanny_Tellier%29%2C_oil_on_canvas%2C_100.3_x_73.6_cm%2C_Museum_of_Modern_Art_New_York..jpg";
    }

    close02.onclick = () => {
        modal02.style.display = "none";
    }
}
catch {

}
try {
    var image03 = document.getElementById("modalImg03");

    try {
        var modal03 = document.getElementById("modal03");
        var modalImg03 = document.getElementById("imgsrc03");
        var close03 = document.getElementById("close03");
    }
    catch {

    }
    image03.onclick = () => {
        modal03.style.display = "block";
        modalImg03.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg/500px-Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg";
    }

    close03.onclick = () => {
        modal03.style.display = "none";
    }
}
catch {

}


var swiper = new Swiper(".mySwiper", {
    loop: true,
    grabCursor: true,
    centerSlides: true,
    slidesPerView: 5,
    spaceBetween: 0,
    centeredSlides: true,

    pagination: {
        el: '.swiper-pagination'
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    on: {
        slideChange: function () {
            markSlides(this);
            updateDescription(this.realIndex);
        },
        init: function () {
            markSlides(this);
            updateDescription(this.realIndex);
        }
    },
});

function markSlides(swiper) {
    swiper.slides.forEach(slide => {
        slide.classList.remove('slide-middle', 'slide-adjacent', 'slide-edge', 'right-side-slide', 'right-most-slide', 'left-most-slide', 'left-side-slide');
    });
    const active = swiper.slides[swiper.activeIndex];
    const middle = swiper.slides[swiper.activeIndex];
    const leftAdj = swiper.slides[swiper.activeIndex - 1];
    const rightAdj = swiper.slides[swiper.activeIndex + 1];
    const leftEdge = swiper.slides[swiper.activeIndex - 2];
    const rightEdge = swiper.slides[swiper.activeIndex + 2];

    if (middle) {
        middle.classList.add('slide-middle');
    }
    if (leftAdj) {
        leftAdj.classList.add('slide-adjacent');
        leftAdj.classList.add('left-side-slide');
    }
    if (rightAdj) {
        rightAdj.classList.add('slide-adjacent');
        rightAdj.classList.add('right-side-slide');
    }
    if (leftEdge) {
        leftEdge.classList.add('slide-edge');
        leftAdj.classList.add('left-most-slide');
    }
    if (rightEdge) {
        rightEdge.classList.add('slide-edge');
        rightAdj.classList.add('right-most-slide');
    }
}

function updateDescription(realIndex) {
    getSection();
    const descriptions = document.querySelectorAll('.descp div');

    descriptions.forEach((p, i) => {
        p.classList.toggle('active', i === realIndex);
    });
}

function getSection() {
    document.querySelectorAll(".title").forEach(child => {
        child.addEventListener(".click", (e) => {
            // const parent = e.currentTarget.parentElement;
            }
        )
    });
}
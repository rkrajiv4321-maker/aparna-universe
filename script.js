console.log("SCRIPT IS RUNNING");

window.addEventListener("load", () => {

    // Hide loader after 5 sec
    setTimeout(() => {

        const loader = document.getElementById("loader");

        if(loader){
            loader.classList.add("hidden");
        }

    }, 5000);

    // Animation observer
    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if(entry.isIntersecting){

                entry.target.classList.add("show-section");

            }

        });

    }, {
        threshold: 0.15
    });

    const sections =
        document.querySelectorAll("section");

    sections.forEach((section) => {

        if(section.id !== "hero"){

            section.classList.add("hidden-section");

        }

        observer.observe(section);

    });

});


const secretBtn =
    document.getElementById("secret-btn");

const secretPopup =
    document.getElementById("secret-popup");

const closePopup =
    document.getElementById("close-popup");

if(secretBtn){

    secretBtn.addEventListener("click", () => {

        secretPopup.style.display = "flex";

    });

}

if(closePopup){

    closePopup.addEventListener("click", () => {

        secretPopup.style.display = "none";

    });

}


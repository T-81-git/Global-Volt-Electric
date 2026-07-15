console.log("Global Volt Electric v2.0 Loaded Successfully");

// ==============================
// BACK TO TOP
// ==============================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // Hide the button when the page first loads
    backToTop.style.opacity = "0";
    backToTop.style.visibility = "hidden";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.style.opacity = "1";
            backToTop.style.visibility = "visible";

        } else {

            backToTop.style.opacity = "0";
            backToTop.style.visibility = "hidden";

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}
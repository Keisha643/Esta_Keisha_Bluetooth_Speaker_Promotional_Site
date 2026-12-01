(() => {
    console.log("JS Loaded");


    // GSAP 
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-content", {
        opacity: 0,
        y: 100,
        duration: 1.5
    });

    gsap.from("#viewer", {
        opacity: 0,
        scale: 0.8,
        duration: 1
    });

    gsap.to(".Hotspot", {
        scale: 1.2,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        stagger: 0.1
    });

    gsap.fromTo(
        ".img-before-wrapper",
        {
            width: "100%"
        },
        {
            width: "50%",
            duration: 2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#xray",
                start: "top 70%"
            }
        }
    );

    gsap.from(".spec-box", {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        scrollTrigger: {
            trigger: ".specs",
            start: "top 75%"
        }
    });

    ScrollTrigger.create({
        trigger: "#features",
        start: "top center",

        onEnter: () => {
            const navLink =
                document.querySelector('a[href="#features"]');

            if (navLink) {
                navLink.classList.add("active");
            }
        }
    });


    // HOTSPOT DATA
    const infoBoxes = [
        {
            title: "USB-C Charger",
            text: "Provides power to the speaker's built-in battery, allowing it to charge and operate.",
            image: "images/charger-svgrepo-com.svg"
        },
        {
            title: "Power Control",
            text: "Quickly power the speaker on or off.",
            image: "images/power-button-svgrepo-com.svg"
        },
        {
            title: "Volume Controls",
            text: "Easily adjust your audio levels.",
            image: "images/sound-loud-filled-svgrepo-com.svg"
        },
        {
            title: "Play & Pause",
            text: "Convenient playback controls at your fingertips.",
            image: "images/play-pause-svgrepo-com.svg"
        },
        {
            title: "Premium Woofer",
            text: "Deep bass performance that brings every track to life.",
            image: "images/woofer-svgrepo-com.svg"
        },
        {
            title: "Precision Tweeter",
            text: "Delivers crisp highs and detailed audio clarity.",
            image: "images/tweeter-svgrepo-com.svg"
        }
    ];


    // HOTSPOT SECTION
    function loadInfo() {
        infoBoxes.forEach((infoBox, index) => {

            const selected =
                document.querySelector(
                    `#hotspot-${index + 2}`
                );

            if (!selected) return;

            const imageElement =
                document.createElement("img");

            imageElement.src =
                infoBox.image;

            imageElement.alt =
                infoBox.title;

            const titleElement =
                document.createElement("h2");

            titleElement.textContent =
                infoBox.title;

            const textElement =
                document.createElement("p");

            textElement.textContent =
                infoBox.text;
          
          selected.appendChild(imageElement);
          selected.appendChild(titleElement);
          selected.appendChild(textElement);
        });
    }


    // X-RAY SLIDER
    const slider = document.querySelector("#comparisonSlider");

    const beforeContainer =
        document.querySelector(".img-before-wrapper");

    const sliderLine =
        document.querySelector(".slider-line");

    if (
        slider &&
        beforeContainer &&
        sliderLine
    ) {
        slider.addEventListener("input", () => {

            beforeContainer.style.width =
                `${slider.value}%`;

            sliderLine.style.left =
                `${slider.value}%`;
        });
    }


    // FEATURE HOVER EFFECTS
    function addFeatureHoverEffects() {
        const cards = document.querySelectorAll(".feature-card");
        
        cards.forEach(card => {

          card.addEventListener("mouseenter", () => {

                gsap.to(card, {
                    y: -10,
                    duration: 0.3
                });

            });

          card.addEventListener("mouseleave", () => {
                gsap.to(card, {
                    y: 0,
                    duration: 0.3
                });

            });

        });
    }


    // AJAX VARIABLES
    const featureContainer =
        document.querySelector("#feature-container");

    const specsContainer =
        document.querySelector("#specs-container");

    const featureTemplate =
        document.querySelector("#feature-template");

    const specTemplate =
        document.querySelector("#spec-template");

    const featuresLoading =
        document.querySelector("#features-loading");

    const specsLoading =
        document.querySelector("#specs-loading");

    const featuresError =
        document.querySelector("#features-error");

    const specsError =
        document.querySelector("#specs-error");


    // FETCH FEATURES
    async function fetchFeatures() {
        try {
            const response =
                await fetch("./data/features.json");

            if (!response.ok) {
                throw new Error(
                    "Feature request failed"
                );
            }

            const data =
                await response.json();

            buildFeatures(data);

            if (featuresLoading) {
                featuresLoading.classList.add("hidden");
            }

        } catch (error) {
            console.error(error);
            if (featuresLoading) {
      featuresLoading.classList.add("hidden");
            }

            if (featuresError) {
                featuresError.classList.remove("hidden");
            }
        }
    }

    function buildFeatures(data) {
        data.forEach(feature => {
            const clone = featureTemplate.content.cloneNode(true);

            clone.querySelector(".feature-title")
                .textContent =
                feature.title;

            clone.querySelector(".feature-description")
                .textContent =
                feature.description;

            featureContainer.appendChild(clone);
        });
        
        gsap.from(".feature-card", {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".features",
                start: "top 70%"
            }
        });

        addFeatureHoverEffects();
    }


    // FETCH SPECS
    async function fetchSpecs() {
        try {
            const response =
                await fetch("./data/specs.json");

            if (!response.ok) {
                throw new Error(
                    "Specs request failed"
                );
            }

            const data =
                await response.json();

            buildSpecs(data);

            if (specsLoading) {
                specsLoading.classList.add("hidden");
            }

        } catch (error) {
            console.error(error);

            if (specsLoading) {
                specsLoading.classList.add("hidden");
            }

            if (specsError) {
        specsError.classList.remove("hidden");
            }
        }
    }

    function buildSpecs(data) {
        data.forEach(spec => {
            const clone =
        specTemplate.content.cloneNode(true);

            clone.querySelector(".spec-label")
                .textContent =
                spec.label;

            clone.querySelector(".spec-value")
                .textContent =
                spec.value;

            specsContainer.appendChild(clone);
        });
    }

    loadInfo();

    fetchFeatures();

    fetchSpecs();

})();
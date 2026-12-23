
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("active");
});

// CLOSE MENU AFTER CLICK

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
    });
});

// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const event = document.getElementById("eventType").value;

    const date = document.getElementById("eventDate").value;

    const message = document.getElementById("customerMessage").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    const hallNumber = "919039363168";

    const bookingMessage =
`Hello Pihu Marriage Hall,

I want to enquire about booking.

Name: ${name}
Mobile: ${phone}
Event: ${event}
Date: ${date}
Message: ${message}

Please share booking details and charges.

Thank you.`;

    const whatsappURL =
        "https://wa.me/" +
        hallNumber +
        "?text=" +
        encodeURIComponent(bookingMessage);

    window.open(whatsappURL, "_blank");

});
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuBtn = document.getElementById("menuBtn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("active");
        });

        document.querySelectorAll("#navbar a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
            });
        });
    }

    // BOOKING FORM
    const form = document.getElementById("bookingForm");

    if (!form) {
        console.error("Booking form not found!");
        return;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const event = document.getElementById("eventType").value;
        const date = document.getElementById("eventDate").value;
        const message = document.getElementById("customerMessage").value.trim();

        if (!name || !phone || !event || !date) {
            alert("Please fill all required details.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10 digit mobile number.");
            return;
        }

        const hallNumber = "919039363168";

        const whatsappMessage =
`Hello Pihu Marriage Hall!

I want to enquire about booking.

Name: ${name}
Mobile: ${phone}
Event: ${event}
Date: ${date}
Message: ${message}

Please share booking details and charges.`;

        const whatsappURL =
            "https://wa.me/" + hallNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;
    });

});
alert("welcome to pihu marriage hall official website")
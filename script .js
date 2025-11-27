// Auto Slide Profile Image
const images = ["por.png", "por2.png", "por3.png"];
let index = 0;

setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById("profile-img").src = images[index];
}, 4000);


// WhatsApp Button
function openWhatsApp() {
    window.open("https://wa.me/2347072469903?text=Hello%20Joe%20Tech,%20I%20need%20your%20design%20services.", "_blank");
}


// EmailJS Contact Form
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.send("service_rxi1cyl", "template_ttbpouk", {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    })
    .then(() => {
        document.getElementById("status").innerHTML = "Message Sent Successfully!";
        document.getElementById("status").style.color = "#66FCF1";
        document.getElementById("contact-form").reset();
    }, () => {
        document.getElementById("status").innerHTML = "Message Failed!";
        document.getElementById("status").style.color = "red";
    });
});


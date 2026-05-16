// Mobile Navigation
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
  menuBtn.addEventListener("click", () => {

    if(navLinks.style.display === "flex"){
      navLinks.style.display = "none";
    } else {
      navLinks.style.display = "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "70px";
      navLinks.style.right = "20px";
      navLinks.style.background = "#0f172a";
      navLinks.style.padding = "20px";
      navLinks.style.borderRadius = "10px";
    }

  });
}

// Contact Form
const contactForm = document.querySelector(".contact-form");

if(contactForm){

  contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Message Sent Successfully!");

    contactForm.reset();

  });

}
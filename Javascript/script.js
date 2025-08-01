// Faq Accordion


document.addEventListener("DOMContentLoaded", () => {
  
  const faqContent = document.querySelector(".faq-content");

  faqContent.addEventListener('click', (e) => {
    const groupHeader = e.target.closest(".faq-headder");

    if (!groupHeader) return;
   

    const group = groupHeader.parentElement;
    const groupBody = group.querySelector(".faq-group-body");
    const icon = groupHeader.querySelector("i");

    icon.classList.toggle('fa-plus');
    icon.classList.toggle('fa-minus');

    groupBody.classList.toggle('open');

    const otherGroup = faqContent.querySelectorAll(".faq-group");

    otherGroup.forEach((otherGp) => {

      console.log(otherGp);
      
      if (otherGp !== group) {
        const othergroupBody = otherGp.querySelector(".faq-group-body");
        const ohthericon = otherGp.querySelector(".faq-headder i");

        othergroupBody.classList.remove('open');
        ohthericon.classList.remove('fa-minus');
        ohthericon.classList.add('fa-plus');
      }
    })
  
  })
});


//mobile menu


document.addEventListener('DOMContentLoaded', () => {
  
  const hambrger = document.querySelector(".ham-btn");
  const mobileMenu = document.querySelector(".mobile-menu");
  
  console.log(hambrger);
  
  hambrger.addEventListener('click', () => {
    mobileMenu.classList.toggle("active");
  })

})
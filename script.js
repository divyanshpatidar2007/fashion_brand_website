

//    1. ADD TO CART FUNCTION


let cartCount = 0;

function addToCart() {

    cartCount++;

    document.getElementById("cart-count").innerText =
        cartCount;

    alert("Product added to cart!");
}



//    2. CONTACT FORM


let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        let email = document.getElementById("email").value;

        let message = document.getElementById("message").value;

        if (name === "" || email === "" || message === "") {

            alert("Please fill all the fields!");

        } else {

            document.getElementById("success").innerText =
                "Thank you! Your message has been submitted.";

            contactForm.reset();

        }

    });

}

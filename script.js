function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

function addToCart() {
    alert("Item added to cart!");
}

function submitForm() {
    let name = document.getElementById("name").value;
    alert("Thank you " + name + "! We will contact you soon.");
    return false;
}

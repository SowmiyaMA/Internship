// HEADER LOAD
fetch("components/header.html")
.then(response => response.text())
.then(data => {

    document.getElementById("header").innerHTML = data;

    // HAMBURGER MENU
    const menuIcon = document.querySelector(".menu-icon");
    const navMenu = document.querySelector("nav ul");

    menuIcon.addEventListener("click", () => {
        navMenu.classList.toggle("show");
        if(mobileMenu.classList.contains("show")){
                menuIcon.innerHTML = "✖";
            }
            else{
                menuIcon.innerHTML = "☰";
            }
    });

});

// FOOTER LOAD
fetch("components/footer.html")
.then(response => response.text())
.then(data => {
    document.getElementById("footer").innerHTML = data;
});
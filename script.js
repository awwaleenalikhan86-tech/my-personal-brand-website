function toggleMenu() {

    const menu = document.getElementById("menu");

    if (menu.style.right === "0px") {
        menu.style.right = "-260px";
    }

    else {
        menu.style.right = "0px";
    }
}

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function openAccount() {
    document.getElementById("accountPopup").style.display = "flex";
}

function closeAccount() {
    document.getElementById("accountPopup").style.display = "none";
}


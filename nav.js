function toggleMenu() {
    var links = document.getElementById("navLinks");
    var button = document.querySelector(".menu-btn");

    if (!links) {
        return;
    }

    links.classList.toggle("show");

    if (button) {
        var isOpen = links.classList.contains("show");
        button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
}

var isPidgin = false;

function togglePidgin() {
    isPidgin = !isPidgin;
    document.documentElement.setAttribute("lang", isPidgin ? "pcm" : "en");

    var buttons = document.querySelectorAll("button");
    buttons.forEach(function (button) {
        if (button.textContent.includes("Pidgin") || button.textContent.includes("English")) {
            button.textContent = isPidgin ? "Switch to English" : "Pidgin / English";
        }
    });
}

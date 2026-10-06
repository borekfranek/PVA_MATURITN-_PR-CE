// Najdeme tlačítko menu a navigaci.
var menuButton = document.querySelector(".menu-toggle");
var navigation = document.querySelector(".navbar");

// Po kliknutí se menu otevře nebo zavře.
menuButton.addEventListener("click", function () {
	var menuIsOpen = menuButton.getAttribute("aria-expanded") === "true";

	if (menuIsOpen) {
		menuButton.setAttribute("aria-expanded", "false");
		menuButton.setAttribute("aria-label", "Otevřít navigaci");
		navigation.classList.remove("is-open");
	} else {
		menuButton.setAttribute("aria-expanded", "true");
		menuButton.setAttribute("aria-label", "Zavřít navigaci");
		navigation.classList.add("is-open");
	}
});

// Po kliknutí na odkaz se menu zavře.
var navigationLinks = navigation.querySelectorAll("a");

for (var i = 0; i < navigationLinks.length; i++) {
	navigationLinks[i].addEventListener("click", function () {
		menuButton.setAttribute("aria-expanded", "false");
		menuButton.setAttribute("aria-label", "Otevřít navigaci");
		navigation.classList.remove("is-open");
	});
}

// Klávesou Escape lze menu také zavřít.
document.addEventListener("keydown", function (event) {
	if (event.key === "Escape") {
		menuButton.setAttribute("aria-expanded", "false");
		menuButton.setAttribute("aria-label", "Otevřít navigaci");
		navigation.classList.remove("is-open");
	}
});
const formularz = document.querySelector("#formularz-kontakt"); // Formularz kontaktowy
const popup = new bootstrap.Modal(document.querySelector("#popup-kontakt")); // Okno Bootstrap

formularz.addEventListener("submit", function (event) {
    event.preventDefault(); // Zatrzymanie wysyłki i przeładowania strony
    formularz.reset(); // Wyczyszczenie pól
    popup.show(); // Otwarcie okna po walidacji formularza
});

document.querySelector("#popup-kontakt").addEventListener("hidden.bs.modal", function () {
    formularz.querySelector("button[type=submit]").focus(); // Powrót fokusu po zamknięciu
});

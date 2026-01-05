import { rechargeAccount, getActiveCards } from "../Service/RechargerServices.js";

const amountInput = document.getElementById("amount");
const cardIdInput = document.getElementById("cardId");
const rechargeBtn = document.getElementById("rechargeBtn");
const errorMessage = document.getElementById("errorMessage");
const retourBtn=document.getElementById("retourBtn");

const user = JSON.parse(sessionStorage.getItem("user"));
if (!user) window.location.href = "/src/View/index.html";

//  affiche les IDs des cartes disponibles
getActiveCards(user).then(cards => {
    cardIdInput.placeholder = `IDs disponibles : ${cards.map(c => c.id).join(", ")}`;
}).catch(err => errorMessage.textContent = err);

rechargeBtn.addEventListener("click", () => {
    const amount = parseFloat(amountInput.value);
    const cardId = cardIdInput.value.trim();

    rechargeBtn.disabled = true;
    rechargeBtn.textContent = "Chargement...";

    rechargeAccount(user, amount, cardId)
        .then(() => {
            rechargeBtn.style.backgroundColor = "#2ecc71";
            rechargeBtn.textContent = "✓ Succès";
            setTimeout(() => window.location.href = "dashboard.html", 1000);
        })
        .catch(err => {
            rechargeBtn.disabled = false;
            rechargeBtn.textContent = "Recharger";
            errorMessage.textContent = err;
        });
});

retourBtn.addEventListener("click", () => window.location.href = "dashboard.html");
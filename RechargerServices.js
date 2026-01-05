import { cards, transactions } from "../Model/Data.js";

function loadData() {
    let storedCards = sessionStorage.getItem('ewallet_cards');
    let storedTransactions = sessionStorage.getItem('ewallet_transactions');
    
    if (!storedCards) {
        sessionStorage.setItem('ewallet_cards', JSON.stringify(cards));
        sessionStorage.setItem('ewallet_transactions', JSON.stringify(transactions));
    }
    
    return {
        cards: JSON.parse(sessionStorage.getItem('ewallet_cards')),
        transactions: JSON.parse(sessionStorage.getItem('ewallet_transactions'))
    };
}

export function getActiveCards(user) {
    return new Promise((resolve, reject) => {
        if (!user) return reject("Utilisateur non connecté");
        const data = loadData();
        const userCards = data.cards.filter(c => c.userId === user.id && c.active);
        userCards.length === 0 ? reject("Aucune carte active") : resolve(userCards);
    });
}

export function rechargeAccount(user, amount, cardId) {
    return new Promise((resolve, reject) => {
        if (!amount || amount < 10) return reject("Minimum 10 DH");
        
        const data = loadData();
        const cardIndex = data.cards.findIndex(c => String(c.id) === String(cardId) && c.userId === user.id);

        if (cardIndex !== -1) {
            // Mise à jour Solde
            data.cards[cardIndex].balance += amount;
            
            // Ajout Transaction
            const newTrans = {
                id: Date.now(),
                cardId: parseInt(cardId),
                type: "credit",
                title: "Recharge de compte",
                date: new Date().toLocaleDateString("fr-FR"),
                amount: amount,
                status: "succeeded"
            };
            data.transactions.push(newTrans);

            // Sauvegarde Session
            sessionStorage.setItem('ewallet_cards', JSON.stringify(data.cards));
            sessionStorage.setItem('ewallet_transactions', JSON.stringify(data.transactions));
            resolve();
        } else {
            reject("Carte invalide");
        }
    });
}
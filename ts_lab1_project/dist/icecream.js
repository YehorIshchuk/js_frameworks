"use strict";
function calculateIceCreamPrice() {
    const size = prompt("Виберіть розмір (small/big):");
    if (!size) {
        console.log("Розмір не обрано!");
        return;
    }
    let price = 0;
    if (size === "small")
        price += 10;
    else if (size === "big")
        price += 25;
    else {
        console.log("Невірний розмір!");
        return;
    }
    const toppingsInput = prompt("Введіть начинки (chocolate, caramel, berries) через кому:");
    if (!toppingsInput) {
        console.log("Необхідно обрати хоча б одну начинку!");
        return;
    }
    const toppings = toppingsInput.split(",").map(t => t.trim());
    toppings.forEach(t => {
        if (t === "chocolate")
            price += 5;
        if (t === "caramel")
            price += 6;
        if (t === "berries")
            price += 10;
    });
    const marsh = prompt("Додати маршмелоу? (yes/no)");
    if (marsh === "yes")
        price += 5;
    console.log(`Вартість морозива: ${price} грн`);
}
calculateIceCreamPrice();

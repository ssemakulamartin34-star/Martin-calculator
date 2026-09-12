// ==========================================
// MARTIN SSEMAKULA CALCULATOR
// ==========================================

const display = document.getElementById("box");
const buttons = document.querySelectorAll(".buttons button");
const profile = document.querySelector(".profile");

let expression = "";
let profileShown = false;


// ==========================================
// HIDE PROFILE AT START
// ==========================================

profile.style.display = "none";


// ==========================================
// SHOW PROFILE AFTER FIRST SELECTION
// ==========================================

function showProfile() {
    if (!profileShown) {
        profileShown = true;

        profile.style.display = "block";

        // Smooth appearance
        profile.style.opacity = "0";
        profile.style.transform = "translateY(30px)";

        setTimeout(() => {
            profile.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";

            profile.style.opacity = "1";
            profile.style.transform = "translateY(0)";
        }, 50);
    }
}


// ==========================================
// UPDATE DISPLAY
// ==========================================

function updateDisplay() {
    display.value = expression || "0";
}


// ==========================================
// ADD VALUE
// ==========================================

function addValue(value) {

    showProfile();

    // Prevent multiple decimal points
    if (value === ".") {

        const parts = expression.split(/[+\-*/%]/);
        const currentNumber = parts[parts.length - 1];

        if (currentNumber.includes(".")) {
            return;
        }

        if (currentNumber === "") {
            expression += "0";
        }
    }


    // Prevent two operators together
    if ("+-*/%".includes(value)) {

        if (expression === "") {

            if (value === "-") {
                expression = "-";
            }

            updateDisplay();
            return;
        }

        const lastCharacter = expression.slice(-1);

        if ("+-*/%".includes(lastCharacter)) {
            expression = expression.slice(0, -1) + value;
            updateDisplay();
            return;
        }
    }

    expression += value;

    updateDisplay();
}


// ==========================================
// CLEAR
// ==========================================

function clearCalculator() {
    showProfile();

    expression = "";
    updateDisplay();
}


// ==========================================
// DELETE
// ==========================================

function deleteLast() {
    showProfile();

    expression = expression.slice(0, -1);
    updateDisplay();
}


// ==========================================
// CALCULATE
// ==========================================

function calculate() {

    showProfile();

    if (expression === "") {
        return;
    }

    try {

        let calculation = expression;

        // Convert percentage
        calculation = calculation.replace(
            /(\d+(?:\.\d+)?)%/g,
            "($1/100)"
        );

        // Security check
        if (!/^[0-9+\-*/().% ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const answer = Function(
            `"use strict"; return (${calculation})`
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        expression = String(answer);

        updateDisplay();

    } catch (error) {

        display.value = "Error";
        expression = "";

        setTimeout(() => {
            updateDisplay();
        }, 1200);
    }
}


// ==========================================
// BUTTON EVENTS
// ==========================================

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        // First selection
        showProfile();

        if (action === "clear") {
            clearCalculator();
            return;
        }

        if (action === "delete") {
            deleteLast();
            return;
        }

        if (action === "calculate") {
            calculate();
            return;
        }

        if (value !== undefined) {
            addValue(value);
        }

    });

});


// ==========================================
// KEYBOARD SUPPORT
// ==========================================

document.addEventListener("keydown", event => {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        addValue(key);
    }

    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ) {
        addValue(key);
    }

    else if (key === ".") {
        addValue(".");
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

});


// ==========================================
// START
// ==========================================

updateDisplay();
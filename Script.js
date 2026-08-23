let input = document.getElementById("box");
let buttons = document.querySelectorAll("button");

let number = "";

function formatNumber(value) {
    if (value === "") {
        input.value = "";
        return;
    }

    let parts = value.toString().split(".");

    if (!isNaN(parts[0])) {
        parts[0] = Number(parts[0]).toLocaleString("en-US");
    }

    input.value = parts.join(".");
}

buttons.forEach((btn) => {

    btn.addEventListener("click", (e) => {

        let value = e.target.innerHTML;

        // EQUAL
        if (value === "=") {

            try {
                let expression = number
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/");

                number = eval(expression).toString();

                formatNumber(number);

            } catch {
                input.value = "Error";
                number = "";
            }
        }

        // AC
        else if (value === "AC") {

            number = "";
            input.value = "";
        }

        // DELETE
        else if (value === "DEL") {

            number = number.substring(0, number.length - 1);
            input.value = number;
        }

        // PERCENT
        else if (value === "%") {

            try {
                number = (Number(number) / 100).toString();
                formatNumber(number);
            } catch {
                input.value = "Error";
                number = "";
            }
        }

        // EVERYTHING ELSE
        else {

            number += value;

            input.value = number;
        }

    });

});

  
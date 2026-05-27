const gameWrapper = document.querySelector(".game-wrapper");
const userImg = document.querySelector(".user-result img");
const botImg = document.querySelector(".bot-result img");
const statusTxt = document.querySelector(".game-status");
const choiceBtns = document.querySelectorAll(".choice-btn");

const botOptions = ["images/rock.png", "images/paper.png", "images/scissors.png"];
const resultMap = {
    RR: "Empate", RP: "BOT", RS: "VOCÊ",
    PP: "Empate", PR: "VOCÊ", PS: "BOT",
    SS: "Empate", SR: "BOT", SP: "VOCÊ"
};

choiceBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        // Reset visual e estado de "espera"
        userImg.src = botImg.src = "images/rock.png";
        statusTxt.textContent = "Aguarde...";
        
        choiceBtns.forEach((b, i) => b.classList.toggle("active", i === index));
        gameWrapper.classList.add("shaking");

        setTimeout(() => {
            gameWrapper.classList.remove("shaking");

            // Define escolhas
            const userChoice = btn.querySelector("img").src;
            const botChoiceIndex = Math.floor(Math.random() * 3);
            
            userImg.src = userChoice;
            botImg.src = botOptions[botChoiceIndex];

            // Calcula resultado
            const hands = ["R", "P", "S"];
            const userVal = hands[index];
            const botVal = hands[botChoiceIndex];
            const key = userVal + botVal;
            const winner = resultMap[key];

            statusTxt.textContent = userVal === botVal ? "Empate!" : `${winner} VENCEU!`;
        }, 2000);
    });
});
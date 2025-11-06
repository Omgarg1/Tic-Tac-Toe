let box = document.querySelectorAll(".box");
let Newgamebtn = document.querySelector(".New");
let msgContainer = document.querySelector(".msg_Container");
let msg = document.querySelector("#msg");

let turnO = true
const Win_patterns = [[0, 1, 2],
[3, 4, 5],
[6, 7, 8],
[0, 3, 6],
[1, 4, 7],
[2, 5, 8],
[2, 4, 6],
[0, 4, 8]
];

const New_Game = () =>{
    turnO = true;
    boxEnable();
    msgContainer.classList.add("hide")

}
box.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "red";
            turnO = false;
        }
        else {
            box.innerText = "X";
            box.style.color = "blue"
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    })
})
const boxDisable = () => {
    box.forEach((b) => {
        b.disabled = true;
    });
};
const boxEnable = () => {
    box.forEach((b) => {
        b.disabled = false;
        b.innerText = ""
    });
};
const show_winner = (Winner) => {
    msg.innerText = `Congratulations, Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    boxDisable();
}
const checkWinner = () => {
    for (let pattern of Win_patterns) {
        let val1 = box[pattern[0]].innerText;
        let val2 = box[pattern[1]].innerText;
        let val3 = box[pattern[2]].innerText;

        if (val1 !== "" && val1 === val2 && val2 === val3) {
            show_winner(val1);
            return;
        }
    }
    let isDraw = true;
    box.forEach((b) => {
        if (b.innerText === "") {
            isDraw = false;
        }
    });

    if (isDraw) {
        msg.innerText = "It's a Draw!";
        msgContainer.classList.remove("hide");
        boxDisable();
    }
};

Newgamebtn.addEventListener("click",New_Game);
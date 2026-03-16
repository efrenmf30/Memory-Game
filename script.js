let images = [
    ["💖","💛","💜","💖","💚"],
    ["🤎","💗","🖤",`<img src="Wapa.jpeg" alt="Guapa">`,"💙"],
    ["💙","🤎",`<img src="wapos.JPEG" alt="Guapa">`,"🤍",""],
    [`<img src="wapos.JPEG" alt="Guapa">`,"🖤","💚","💝","💜"],
    ["🤍",`<img src="Wapa.jpeg" alt="Guapa">`,"💝","💛","💗"]
];

let firstCell = null;
let firstRow = -1;
let firstCol = -1;
let matches = 0;
let attempts = 0;
let boardLocked = false; // NEW: lock board while checking

function playGame() {
    let display = document.getElementById('content');
    let html = '<table>';

    for(let i = 0; i < images.length; i++){
        html += "<tr>";
        for(let j = 0; j < images[i].length; j++){
            html += `<td onclick="cellClicked(this, ${i}, ${j})">?</td>`;
        }
        html += "</tr>";
    }
    html += "</table>";
    display.innerHTML = html;

    firstCell = null;
    firstRow = -1;
    firstCol = -1;
    matches = 0;
    attempts = 0;
    boardLocked = false;
    displayStats();
    document.getElementById('message').innerHTML = "💌 Click two cards to find a match!";
}

function cellClicked(cell, row, col){
    if(cell.innerHTML !== "?" || boardLocked) return; // ignore clicks if locked

    cell.innerHTML = images[row][col];
    cell.classList.add('flipped');

    if(firstRow === -1){
        firstCell = cell;
        firstRow = row;
        firstCol = col;
        document.getElementById("message").innerHTML = "💌 Pick another card!";
    } else { 
        attempts++; 
        // lock board temporarily
        boardLocked = true;

        if(images[firstRow][firstCol] === images[row][col]){
            matches++;
            cell.classList.add('matched');
            firstCell.classList.add('matched');
            document.getElementById('message').innerHTML = "💖 Match Found!";
            resetTurn();
        } else {
            document.getElementById('message').innerHTML = "❌ Try Again!";
            setTimeout(() => {
                cell.innerHTML = "?";
                firstCell.innerHTML = "?";
                cell.classList.remove('flipped');
                firstCell.classList.remove('flipped');
                resetTurn();
            }, 800);
        }
    }
}

function resetTurn(){
    firstCell = null;
    firstRow = -1;
    firstCol = -1;
    boardLocked = false;
    displayStats();
}

function displayStats(){
    document.getElementById('stats').innerHTML = 
        `Matches: ${matches} | Attempts: ${attempts}`;
}
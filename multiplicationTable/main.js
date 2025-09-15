const trigger = document.getElementById('multiplier') ; 
trigger.addEventListener('keydown', function(event) {
    if (event.key=='Enter'){
        buildTable(); 
    }
    else {
        console.log("enter key is not pressed");
    }
});


function buildTable(){
const  multiplier = parseInt(document.getElementById('multiplier').value) ; 
document.getElementById('header').innerText = `Multiplication table of ${multiplier}`;
var result = 0  ; 
for (let i = 1 ; i <= 10 ; i++) {
    result = i*multiplier ; 
    document.getElementById('table').innerHTML += `<p> ${i}  X  * ${multiplier} = ${result}</p><br>` ;
    }
}

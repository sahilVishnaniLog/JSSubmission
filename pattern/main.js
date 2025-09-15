console.log("script .js loaded") ; 
//var starHTML = document.getElementById('starPattern').innerHTML ;  this will not work because the starHTML has a copy of the srting we need to alter the reference so will the belw code. 
var numberHTML  = document.getElementById('numberPattern'); 
var starHTML = document.getElementById('starPattern') ; 
var star =  ''; 
var number ='' ; 
for(let j=1; j<=5; j++)
    {
        star = ''; 
        number = '' ; 
      for(let i = 1 ; i<=j; i++) {
        star +='* ' ; 
        number +=`${i*j} `; 
      }
      starHTML.innerHTML +=`${star}<br>` ; 
      numberHTML.innerHTML +=`${number}<br>` ; 
    } 

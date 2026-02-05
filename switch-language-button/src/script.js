var toggle=document.getElementById("toggle");
var flag=document.getElementById("flag");

toggle.onclick=switchLang;

function switchLang(){
  //en to fr
  if(flag.classList.contains('en')){
    flag.classList.remove('en');
    flag.classList.add('fr');
    flag.src="https://flagicons.lipis.dev/flags/4x3/fr.svg"
  }
  //fr to en
  else{
    flag.classList.remove('fr');
    flag.classList.add('en');
    flag.src="https://flagicons.lipis.dev/flags/4x3/gb.svg"
  }
}
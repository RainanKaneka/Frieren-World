///////////// Dinamicas dos Icons da barra de Navegação ///////////////////////


// let navIcon = document.querySelectorAll(".navObjects")

// function navIconGrow(){

// for(const items of navIcon){ 

// event.target.style.transform = "scale(2,2)";
// }

// }

// function navIconReduce(){

// for(const items of navIcon){

// event.target.style.transform = "scale(1,1)";
// }    


// }

// for(const items of navIcon){

// items.addEventListener("mouseover", navIconGrow)  

// items.addEventListener("mouseout", navIconReduce)

// }




//////////////////////////////////////////////////////////////////////////////////////



/////////////////////////// Gerador de frase ao carregar a página ///////////////////////////////////////


let randomPhrase = document.getElementById("randomPhrase")

function randomPhraseGenerator(){



const max = 5  ; // Valor máximo (não incluído)
const randomInt = Math.floor(Math.random() * max);
console.log(randomInt)



switch(randomInt){
case 0: randomPhrase.innerHTML = '"⁠Parece que só temos memórias ridículas, mas foi divertido. Fico feliz por ter tido essa aventura com vocês." (Himmel)'
break
case 1: randomPhrase.innerHTML = '"Viajamos por muitos lugares, não é mesmo? Tudo brilhou aos meus olhos como se fosse algo novo. E vocês sempre estiveram presentes nessas memórias." (Himmel)'
break
case 2: randomPhrase.innerHTML = '"⁠Se eu morrer desse jeito, tudo o que eu aprendi com ele sobre coragem, determinação e companheirismo, todas essas memórias preciosas também não desapareceriam deste mundo" (Heiter)'
break
case 3: randomPhrase.innerHTML = '"⁠Não estou pedindo por imortalidade, é só que eu gostaria de ter um pouco mais de tempo." (Heiter)'
break
case 4: randomPhrase.innerHTML = '"⁠Aprender a viver sozinha é a minha forma de agradecer pelo que ele fez." (Fern)'
break
case 5: randomPhrase.innerHTML = '"Frieren, você consegue ver um futuro em que eu morra?" (Serie)'
break
}

}

randomPhraseGenerator();

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
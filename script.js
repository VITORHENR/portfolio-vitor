function ativaLetra(elemento){
    const arrTexto = elemento.innerHTML.split('');
    elemento.innerHTML = '';
    arrTexto.forEach((letra, i)=> {
        setTimeout(()=>{
            elemento.innerHTML += letra;

        }, 75 * i)
        
    });

}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    if(nome === "" || email === "" || mensagem === "") {

        alert("Preencha todos os campos!");

    } else {

        alert("Mensagem enviada com sucesso!");

        formulario.reset();
    }

});
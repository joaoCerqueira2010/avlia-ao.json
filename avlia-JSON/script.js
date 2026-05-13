function cafezes(){
    fetch('av.json')
    .then(response => response.json())
    .then(ddd =>{
        tablet = document.getElementById('indo');

        ddd.forEach(pessoinha =>{
            let linha = document.createElement('tr');

             linha.innerHTML =
             "<td>" + pessoinha.nome + "</td>" +
             "<td>" + pessoinha.idade + "</td>" +
             "<td>" + pessoinha.naionalidade + "</td>"+
             "<td>" + pessoinha.genero + "</td>";
        tablet.appendChild(linha);
        });
    })
}

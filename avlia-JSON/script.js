async function cafe(){
    const destino = document.getElementById('destino');

    try{
            const response = await fetch('dados.json');

            if (!response.ok) throw new Error ('Falha ao carregar dados');
            const cafes = await response.json();

            destino.innerHTML = '';

            cafes.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';

                card.innerHTML = `
                <td> ${pessoinha.genero}</td> 
                 <td> ${pessoinha.genero}</td>   
                 <td> ${pessoinha.genero} </td>        
                 <td> ${pessoinha.genero}</td>
                 <td>     <button>sla</button> </td>
            `;

                card.querySelector('h3').textContent = item.nome;
                card.querySelector('p').textContent = item.descricao;

                destino.appendChild(card);
               
            });
    }   catch (error) {
            console.error('Erro na equisição:', error);
            destino.innerHTML = `<p>Desculpe, não foi possivel carregar as informações no momento.</p>`;
    }

       

}

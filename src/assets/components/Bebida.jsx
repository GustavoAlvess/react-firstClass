function Bebidas() {
    {/* Sem Map
        const bebida1 = {nome: "Latinha", preco: 8.0}
    const bebida2 = {nome: "Suco Natural", preco: 12.0}*/}
        const bebidas = [ { id: 1, nome: "Latinha", preco: 8.0},
   { id: 2, nome: "Suco Natural", preco: 12.0}]
  
   

    return (
        <ul>
            {/*}
            Sem Map
            <li>Bebida: {bebida1.nome} - R${bebida1.preco.toFixed(2)}</li>
            <li>Bebida: {bebida2.nome} - R${bebida2.preco.toFixed(2)}</li>
            {*/}

            {bebidas.map( (bebida) =>
            <li key={bebida.id}>{bebida.nome} - R${bebida.preco.toFixed(2)}</li>
            )}
            
        </ul>
    )
}

export default Bebidas
import {useState} from 'react'

function BotaoContador() {
    const [ contador, setContador ] = useState(0)
    return(
        <>
        <p>Valor: {contador} </p>
        <button onClick={() => setContador(contador + 1)}>Aumentar</button>
        <button onClick={() => setContador(contador  - contador)}>Resetar</button>
        <button onClick={() => setContador(contador  - 1)}>Diminuir</button>
        </>
    )

}

export default BotaoContador
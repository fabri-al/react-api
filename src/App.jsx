import { useState, useEffect } from 'react'
import axios from "axios"

function App() {

  const [attrici, setAttrici] = useState([]);

  function callApi() {

    const apiUrl = "https://lanciweb.github.io/demo/api/actresses/";

    axios.get(`${apiUrl}`).then(response => {

      setAttrici(response.data)
    })
  }

  useEffect(callApi, [])

  return (
    <div id>


      <h1>Lista Attrici</h1>
      <br />
      <div>{attrici.map((actress, i) =>
        <div id ="container">
          <p key={i}>{i + 1}. {actress.name}</p>
          <p>Anno: {actress.birth_year}</p>
          <p>Nazionalità: {actress.nationality}</p>
          <p>Biografia: {actress.biography}</p>
          <br />
        </div>
      )}

        
      </div>
    </div>
  )
}

export default App

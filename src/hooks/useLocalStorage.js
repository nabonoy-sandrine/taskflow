import { useState, useEffect } from 'react'

function useLocalStorage(cle, valeurInitiale) {

  // Au démarrage on lit le localStorage
  const [valeur, setValeur] = useState(() => {
    const donneesSauvegardees = localStorage.getItem(cle)
    if (donneesSauvegardees) {
      return JSON.parse(donneesSauvegardees)
    } else {
      return valeurInitiale
    }
  })

  // À chaque modification  on sauvegarde dans localStorage
  useEffect(() => {
    localStorage.setItem(cle, JSON.stringify(valeur))
  }, [cle, valeur])

  return [valeur, setValeur]
}

export default useLocalStorage
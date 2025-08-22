import Cartes from"./Cartes"
import "./Careau.css"
function Careau({Carrer}){
return(
<>
<div className="div_globale">

{Carrer.map((valeur, index) => (
  <Cartes
    key={index}
    image={valeur.image}
    titre={valeur.titre}
    description={valeur.description}
  />
))}
</div>
</>

)
}
export default Careau
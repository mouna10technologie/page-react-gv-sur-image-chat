import Body from "./Body"
import Careau from "./Careau"
import Header from "./Header"
import "./App.css"
function App(){
let box=[[
  {image:"https://www.starnimo.com/wp-content/uploads/2020/12/chaton-mignon-roux-821x1536.jpg",
   titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},

   {image:"https://tse1.mm.bing.net/th/id/OIP.-9Hce2LGQRpoJqY9dYBTVAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
  titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},


   {image:"https://th.bing.com/th/id/R.aa4465a82d7c41772cd9b73f1a1388c1?rik=64VuoBeZzZZk3A&riu=http%3a%2f%2fzezete2.z.e.pic.centerblog.net%2fo%2f57f1222d.jpg&ehk=ySwjp0IShWGgjaKNnBk7%2fBEy6FHg97%2bHaCaA%2ftZSqCA%3d&risl=&pid=ImgRaw&r=0",
   titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},


],

[
  {image:"https://cdn.pixabay.com/photo/2023/11/10/12/13/kitten-8379246_1280.jpg",
  titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},

   {image:"https://t4.ftcdn.net/jpg/06/60/28/37/360_F_660283738_PhGECIrZKwzMt09ndRJpiV33rJSuO99j.jpg",
   titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},

   {image:"https://img.freepik.com/fotos-premium/suesse-kaetzchen_878233-1689.jpg",
  titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},


],

[
  {image:"https://www.zooplus.be/magazine/wp-content/uploads/2019/06/comprendre-le-langage-des-chats.jpg",
   titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},

   {image:"https://th.bing.com/th/id/R.af957a53c79a3b84522915cc35be40cb?rik=oxAyYC4T6uRqxw&riu=http%3a%2f%2fthecatcafe.sg%2fwp-content%2fuploads%2f2022%2f12%2fSkippy-495x400.jpg&ehk=WA7bAjy%2b%2biIutNCCq0M%2bhtlTzQbKZLCqmNAteri77qw%3d&risl=&pid=ImgRaw&r=0",
   titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},

   {image:"https://tse3.mm.bing.net/th/id/OIP.VreYwdGuxTAr1m3xb8skwgHaE7?pid=ImgDet&w=178&h=118&c=7&dpr=1.5&o=7&rm=3",
  titre:"Chat",
   description:"Le chat est un petit mammifère domestique appartenant à la famille des félidés. Il est souvent apprécié pour sa compagnie, sa propreté naturelle, et son comportement indépendant.",},

],
]
return(

<>
<div>
<Header/>
<Body/>
{box.map((Carrer)=>(
<Careau Carrer={Carrer}/>))}
</div>
</>
)

}
export default App
import "./App.css"
import { useState } from "react"

function App(){

const posts = [
{ id:1, categoria:"Paisagem", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470"},
{ id:2, categoria:"Países", img:"https://static.significados.com.br/foto/curiosidades-japao-himeji.jpg?width=1024"},
{ id:3, categoria:"Paisagem", img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"},
{ id:4, categoria:"Países", img:"https://inglaterrabrasil.com.br/wp-content/uploads/sites/8/2022/08/conheca-londres.jpg"},
{ id:5, categoria:"Lifestyle", img:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"},
{ id:6, categoria:"Lifestyle", img:"https://images.unsplash.com/photo-1500534623283-312aade485b7"},
]

const categorias = ["Todos","Paisagem","Países","Lifestyle"]

const [categoria,setCategoria] = useState("Todos")
const [likes,setLikes] = useState({})
const [comentarios,setComentarios] = useState({})
const [texto,setTexto] = useState({})

function curtir(id){
setLikes({...likes,[id]:(likes[id]||0)+1})
}

function comentar(id){

if(!texto[id]) return

const lista = comentarios[id] || []

setComentarios({
...comentarios,
[id]: [...lista,texto[id]]
})

setTexto({
...texto,
[id]:""
})

}

const filtrados = categoria==="Todos"
? posts
: posts.filter(p=>p.categoria===categoria)

return(

<div className="app">

<header className="header">

<h1>Gallery & VSCO✨</h1>

<nav>
<a href="#home">Home</a>
<a href="#galeria">Galeria</a>
<a href="#contato">Contato</a>
</nav>

</header>


<section className="hero" id="home">

<h2>Página de Perfil Pessoal</h2>
<p>Um espaço para compartilhar minha vida em forma de imagens!</p>
<p><h5>por Maria Rita Dalfito Cardoso</h5></p>

</section>


<section className="categorias" >

{categorias.map(c=>(
<button
key={c}
onClick={()=>setCategoria(c)}
className={categoria===c ? "ativo":""}
>
{c}
</button>
))}

</section>


<section className="feed" id="galeria">

{filtrados.map(post=>(

<div className="card" key={post.id} id={post.id}>

<img src={post.img} />

<div className="info">

<button onClick={()=>curtir(post.id)}>
❤︎ {likes[post.id] || 0}
</button>

</div>

<div className="comentarios">

<input
placeholder="Comentar..."
value={texto[post.id] || ""}
onChange={(e)=>
setTexto({
...texto,
[post.id]:e.target.value
})
}
/>

<button onClick={()=>comentar(post.id)}>
Enviar
</button>

<div>

{(comentarios[post.id]||[]).map((c,i)=>(
<p key={i}>{c}</p>
))}

</div>

</div>

</div>

))}

</section>


<footer className="footer" id="contato">

<p>© 2026 Gallery & dreams - Todos os direitos reservados.</p>
<p>Moda • Paisagem • Inspiração</p>
<p>Email:maria@gmail.com</p>

</footer>

</div>

)

}

export default App
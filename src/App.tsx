import { useState, useEffect } from "react";
// props
// state
// react hooks - useState, useEffect, useContext,

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}
// js types - string, number, boolean, null, undefined, object, symbol, bigint
// typescript types - interface, type, enum, tuple, union, intersection

// <> </> - fragment
// <> - Generic type

const img = null; // ?? null jana undefined teksheret
const defaultImg = "https://systema.kg/img/p/ru-default-home_default.jpg"


const App = () => {
  const [posts, setPosts] = useState<Post[] | null>(null);

 useEffect(() => {

      fetch("https://jsonplaceholder.typicode.com/posts")
      .then( res => res.json())
      .then( data => {
        console.log(data);
          setPosts(data);
      })
 }, [])

 if(posts === null) {
  return <div>Loading...</div>
 }

  
  return (
    <div>
      {posts.map((item) => {
        return (
          <div key={item.id}>
            <img width={200} src={img ?? defaultImg} alt="" /> 
            <h2>{item.title}</h2>
          </div>
        )
      })}
    </div>
  )
}

export default App;
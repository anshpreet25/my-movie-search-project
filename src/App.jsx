import React, { useState } from 'react'
import './App.css'

const App = () => {
// page client server response dega ---> client server respons
  const[search,setSearch]=useState("");
  const[result,setResult]=useState(null);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);
  async function searchMovie(e){
    e.preventDefault();
    let apikey="1cca0c72"
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`
    try{
      setLoading(true)
        const res=await fetch(url);
        if(!res.ok) throw new Error("Movie not Found")
          const data=await res.json();
        setResult(data);
        console.log(data);
    }
    catch(err){
setError(err.message)
    }
    finally{setLoading(false)}

  }
  return (
    <>
      <div className='container'>

        <h1>Movie search app</h1>
        <form onSubmit={searchMovie}>
          <input type='search' value={search} onChange={(e)=>{setSearch(e.target.value)}}/>
          <button>Search</button>
        </form>
        <div className='movie-list'>
          {result && (
            <div>
              {result.Search.map((val) => {
  return (
    <div className='movie' key={val.imdbID}>
      <img src={val.Poster} alt={val.Title} />
      <h2>{val.Title}</h2>
    </div>
  );
})}
              </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App

import { use, useState } from 'react';
import './App.css';

function App() {
  
  let movies = [
    {"name": "Чужой", "prodyear" : 1978, "src": "/alien.webp", "status":"want"},
    {"name": "Морпехи", "prodyear" : 2005, "src": "/jarhead.webp", "status":"seen"},
    {"name": "Побег из шоушенка", "prodyear" : 1994, "src": "/shoushenk.webp", "status":"seen"},
  ]
  const [all, setAll] = useState(true);
  const [seen, setSeen] = useState(false);
  const [wantToSee, setWantToSee] = useState(false);


  const showMovies = (movies) =>{
    return (
      <div>
        <div className='header'>
          <button className={all ? "active" : ""}  type='checkbox'
            onClick={()=>{
              if(all){
                setAll(false);
              }else{
                setAll(true);
                setSeen(false);
                setWantToSee(false);
              }
            }}            >
              Все</button>
          <button className={seen ? "active" : ""}  type='checkbox'
            onClick={()=>{
              if(seen){
                setSeen(false);
              }else{
                setSeen(true);
                setAll(false);
                setWantToSee(false);
              }
            }}            >
            Просмотрено</button>
          <button className={wantToSee ? "active" : ""}  type='checkbox'
            onClick={()=>{
              if(wantToSee){
                setWantToSee(false);
              }else{
                setWantToSee(true);
                setAll(false);
                setSeen(false);
              }
            }}            >
            Хочу посмотреть</button>
        </div>

        <div className='movies_list'>
        {movies.map(
          (item, index) =>{
            if (all){
              return(
                <div className= 'movie' key={index}>
                <img src={item.src}></img>
              </div>
              )              
            }
            if (seen && item.status === "seen"){
              return(
                <div className= 'movie' key={index}>
                <img src={item.src}></img>
              </div>
              )  
            }
            if (wantToSee && item.status === "want"){
              return(
                <div className= 'movie' key={index}>
                <img src={item.src}></img>
              </div>
              )  
            }
              
            
            
          }
        )}
        </div>
      </div>
    )
  }

  return (
    <div className="App">
      <section>
        {showMovies(movies)}
      </section>
    </div>
  );
}

export default App;

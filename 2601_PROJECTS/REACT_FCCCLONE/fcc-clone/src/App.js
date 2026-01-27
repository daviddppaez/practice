import './App.css';
import { data } from './data/data.js';
import { Card } from './components/card.js';

function App() {
  return (
    <div className="App">
      <h1>Bienvenidos a las reseñas de myCopy freeCodeCamp</h1>
      {data.map((i) => (
      <Card 
        img={i.img}
        name={i.name}
        country={i.country}
        job={i.job}
        company={i.company}
        testimony={i.testimony}
      />
      ))}
    </div>
  );
}

export default App;

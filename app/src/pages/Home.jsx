import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import Hangszerek from "./Hangszerek";
import { Link } from "react-router-dom";

function Home() {
  const [instruments, setInstruments] = useState([]);

  useEffect(() => {
    api.get("/instruments")
      .then(res => setInstruments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h1 className="text-center mb-4">Hangszerek</h1>

          <div className="row">
            {instruments.map(item => (
              <Hangszerek key={item.id} instrument={item} />
            ))}
          </div>
      </div>
    </>
  );
}

export default Home;
import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function NewInstrument() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    id: "",
    name: "",
    brand: "",
    price: "",
    quantity: "",
    imageURL: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/instruments", data);
      alert("Sikeres mentés!");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Új hangszer</h2>

        <form onSubmit={handleSubmit}>
          <input name="id" placeholder="ID" onChange={handleChange} className="form-control mb-2"/>
          <input name="name" placeholder="Név" onChange={handleChange} className="form-control mb-2"/>
          <input name="brand" placeholder="Márka" onChange={handleChange} className="form-control mb-2"/>
          <input name="price" placeholder="Ár" onChange={handleChange} className="form-control mb-2"/>
          <input name="quantity" placeholder="Darab" onChange={handleChange} className="form-control mb-2"/>
          <input name="imageURL" placeholder="Kép URL" onChange={handleChange} className="form-control mb-2"/>

          <button className="btn btn-primary">Mentés</button>
        </form>
      </div>
    </>
  );
}

export default NewInstrument;
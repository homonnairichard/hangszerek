import { Link } from "react-router-dom";

function Hangszerek({ instrument }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <Link
          to={`/instruments/${instrument.id}`}
          className="text-decoration-none text-dark"
        >
          <img
            src={instrument.imageURL}
            alt={instrument.name}
            className="card-img-top p-3"
            style={{ height: "250px", objectFit: "contain" }}
          />

          <div className="card-body text-center">
            <small className="text-muted d-block">{instrument.brand}</small>
            <h5>{instrument.name}</h5>
            <p className="mb-1">{instrument.price} HUF</p>
            <p className="text-muted">Készleten: {instrument.quantity} db</p>
          </div>
        </Link>

        <div className="text-center pb-3">
          <i className="bi bi-pencil-square me-3"></i>
          <i className="bi bi-trash"></i>
        </div>
      </div>
    </div>
  );
}

export default Hangszerek;
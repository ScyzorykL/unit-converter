import './App.css';
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.css";

function App() {
    const MULTIPLIER = Math.PI/180;
    // v = [degrees, radians]
    const [v, setV] = useState([0, 0]);

    function conv(whichOne, rawValue) {
        if (rawValue.trim() === "") {
            setV(["", ""]);
            return;
        }

        const num = parseFloat(rawValue);
        if (isNaN(num)) return;

        if (whichOne === 'd')
            setV([rawValue, num * MULTIPLIER]);
        else
            setV([num / MULTIPLIER, rawValue]);
    }

    return (
        <div className="container">
            <div className="ms-5">
                <h1>Unit converter</h1>
                <h3>Degrees to radians</h3>
            </div>
            <div className="container border border-white p-4">
                <label htmlFor="degree" className="form-label">Degrees:</label>
                <input type="number" className="form-control mb-3" value={v[0]} id="degree" onChange={(e) => conv('d', e.target.value)}/>
                <label htmlFor="radian" className="form-label">Radians:</label>
                <input type="number" className="form-control" value={v[1]} id="radian" onChange={(e) => conv('r', e.target.value)}/>
            </div>
        </div>
    );
}

export default App;

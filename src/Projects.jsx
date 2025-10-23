import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function Project() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`${process.env.PUBLIC_URL}/projectData.json`)
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  if (!data) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading Project...</h2>;
  }

  return (
    <div className="project-section">
      <h1>{data.title}</h1>

      {data.intro.map((para, i) => (
        <p key={i}>{para}</p>
      ))}

      <div className="image-row">
        {data.images1.map((img, i) => (
          <img key={i} src={img} alt={`img-${i}`} />
        ))}
      </div>

      {data.middleText.map((para, i) => (
        <p key={i}>{para}</p>
      ))}

      <div style={{ display: "flex", justifyContent: "center", margin: "40px 0" }}>
        <img
          src={data.foodChainImage}
          alt="Food chain diagram"
          style={{
            width: "80%",
            maxWidth: "700px",
            borderRadius: "20px",
            boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
          }}
        />
      </div>

      {data.foodChainDescription.map((para, i) => (
        <p key={i}>{para}</p>
      ))}

      <div className="image-row">
        {data.images2.map((img, i) => (
          <img key={i} src={img} alt={`img-${i}`} />
        ))}
      </div>

      {data.conclusion.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
}

export default Project;

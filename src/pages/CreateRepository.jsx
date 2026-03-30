import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateRepository = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(true);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const owner = localStorage.getItem("userId");

    try {
      const response = await fetch("http://localhost:3002/repo/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          owner,
          name,
          description,
          visibility,
          content: [],
          issues: []
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Repository created successfully!");
        navigate("/");
      } else {
        alert(data.error || "Error creating repository");
      }

    } catch (error) {
      console.error("Error creating repo:", error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Create New Repository</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Repository Name</label><br />
          <input
            type="text"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Description</label><br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>
            <input
              type="checkbox"
              checked={visibility}
              onChange={() => setVisibility(!visibility)}
            />
            Public Repository
          </label>
        </div>

        <button style={{ marginTop: "15px" }} type="submit">
          Create Repository
        </button>
      </form>
    </div>
  );
};

export default CreateRepository;

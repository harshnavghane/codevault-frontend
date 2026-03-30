import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const RepositoryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRepo = async () => {
    try {
      const response = await fetch(
        `http://localhost:3002/repo/${id}`
      );

      const data = await response.json();

      if (response.ok) {
        setRepo(data);
      } else {
        alert(data.error || "Repository not found");
      }

    } catch (error) {
      console.error("Error fetching repo:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:3002/repo/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Repository deleted");
        navigate("/");
      } else {
        alert(data.error);
      }

    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  useEffect(() => {
    fetchRepo();
  }, []);

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

  if (!repo) return <h2 style={{ padding: "20px" }}>Repo not found</h2>;

  return (
    <>
      <Navbar />

      {/* <div style={{ padding: "40px", color: "#c9d1d9" }}>
        <h1>{repo.name}</h1>
        <p>{repo.description}</p>

        <hr />

        <p>⭐ Stars: {repo.stars?.length || 0}</p>
        <p>👤 Owner: {repo.owner?.username || "Unknown"}</p>
        <p>📅 Created: {new Date(repo.createdAt).toLocaleDateString()}</p> */}

        <button
          onClick={handleDelete}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Delete Repository
        </button>
      {/* </div> */}
    </>
  );
};

export default RepositoryDetails;

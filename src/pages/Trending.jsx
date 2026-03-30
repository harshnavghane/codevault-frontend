import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Trending = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("stars:>10000");

  const navigate = useNavigate();

  // 
  const fetchRepos = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        `https://api.github.com/search/repositories?q=${searchTerm}&sort=stars&order=desc`
      );

      setRepos(response.data.items);
    } catch (err) {
      setError("Failed to fetch repositories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTerm.trim() === "") return;

    const delayDebounce = setTimeout(() => {
      fetchRepos();
    }, 700); // waits 500ms after typing stops

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  // useEffect(() => {
  //   fetchRepos();
  // }, []);

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "8px 16px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#24292e",
          color: "white",
          cursor: "pointer",
        }}
      >
        ← Dashboard
      </button>

      <h1>🔥 Trending Repositories</h1>

      {/* Search Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search repositories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              fetchRepos();
            }
          }}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}

        />
        <button
          onClick={fetchRepos}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#28a745",
            color: "white",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {loading && (
        <p style={{ color: "#666", fontStyle: "italic" }}>
          Searching...
        </p>
      )}

      {!loading &&
        !error &&
        repos.map((repo) => (
          // <div
          //   key={repo.id}
          //   style={{
          //     border: "1px solid #ccc",
          //     padding: "10px",
          //     margin: "10px 0",
          //     borderRadius: "8px",
          //     transition: "all 0.3s ease",
          //     opacity: loading ? 0.6 : 1,
          //   }}
          // >  

          <div
  key={repo.id}
  onClick={() => navigate(`/repo/${repo.owner.login}/${repo.name}`)}
  style={{
    cursor: "pointer",
    border: "1px solid #ccc",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    transition: "all 0.3s ease",
    opacity: loading ? 0.6 : 1,
  }}
>
            <h3>{repo.name}</h3>
            <p>{repo.description}</p>
            <p>⭐ {repo.stargazers_count}</p>
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </div>
        ))}
    </div>
  );
};

export default Trending;
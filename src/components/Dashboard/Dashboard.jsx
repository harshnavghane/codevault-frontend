import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar";

const Dashboard = () => {

  const navigate = useNavigate();

  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  // ================= ⭐ TOGGLE STAR =================
  const handleStar = async (repoID) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:3002/repo/star/${repoID}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      alert(data.message);

      fetchUserRepos();

    } catch (error) {
      console.error("Error starring repo:", error);
    }
  };

  // ================= 🗑 DELETE REPOSITORY =================
  const handleDelete = async (repoID) => {
    try {
      const confirmDelete = window.confirm("Are you sure you want to delete this repository?");
      if (!confirmDelete) return;

      const response = await fetch(
        `http://localhost:3002/repo/delete/${repoID}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Repository deleted successfully!");
        setRepositories((prev) =>
          prev.filter((repo) => repo._id !== repoID)
        );
      } else {
        alert(data.error || "Failed to delete repository");
      }

    } catch (err) {
      console.error("Delete error:", err);
      alert("Server error");
    }
  };

  // ================= 🔄 FETCH USER REPOS =================

  const fetchUserRepos = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const token = localStorage.getItem("token");

      if (!userId || !token) {
        console.error("Missing userId or token");
        return;
      }

      const response = await fetch(
        `http://localhost:3002/repo/user/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Your backend likely returns an array directly
        setRepositories(data.repositories || data);
      } else {
        console.error("Failed to fetch user repos:", data);
      }

    } catch (error) {
      console.error("Error fetching repos:", error);
    }
  };


  /////fileupload///

  const handleFileUpload = async (e, repoId) => {
    const file = e.target.files[0];
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("file", file);

    await fetch(`http://localhost:3002/repo/upload/${repoId}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    alert("File uploaded!");
    fetchUserRepos();
  };


  // ================= 🔄 FETCH SUGGESTED REPOS =================
  const fetchSuggestedRepos = async () => {
    try {
      const response = await fetch(`http://localhost:3002/repo/all`);

      if (!response.ok) {
        console.error("Failed to fetch suggested repos:", response.status);
        return;
      }

      const data = await response.json();
      setSuggestedRepositories(data || []);

    } catch (err) {
      console.error("Error while fetching suggested repositories:", err);
    }
  };

  // ================= 🚀 INITIAL LOAD =================
  useEffect(() => {
    fetchUserRepos();
    fetchSuggestedRepos();
  }, []);

  // ================= 🔍 SEARCH LOGIC =================
  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      setSearchResults(repositories);
    } else {
      const filteredRepo = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(query) ||
        (repo.description &&
          repo.description.toLowerCase().includes(query))
      );

      setSearchResults(filteredRepo);
    }
  }, [searchQuery, repositories]);



  return (
    <>
      <Navbar />

      <section id="dashboard">

        {/* Suggested Repos */}
        <aside>
          <h3>Suggested Repositories</h3>
          {suggestedRepositories.length > 0 ? (
            suggestedRepositories.map((repo) => (
              <div key={repo._id}>
                <h4>{repo.name}</h4>
                <p>{repo.description}</p>
              </div>
            ))
          ) : (
            <p>No suggested repositories.</p>
          )}
        </aside>

        {/* User Repos */}
        <main>
          <button onClick={() => navigate("/create-repo")}>
            ➕ Create Repository
          </button>

          <h2>Your Repositories</h2>

          <div id="search">
            <input
              type="text"
              value={searchQuery}
              placeholder="Search your repositories..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchResults.length > 0 ? (
            searchResults.map((repo) => (
              <div key={repo._id}>
                <h4>{repo.name}</h4>
                <p>{repo.description}</p>
                <input type="file" onChange={(e) => handleFileUpload(e, repo._id)} />
                
                {/* 👀 Show File Link ONLY if file exists */}
                {repo.file && (
                  <div style={{ marginTop: "5px" }}>
                    <a
                      href={`http://localhost:3002/uploads/${repo.file}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      📄 View File
                    </a>
                  </div>
                )}

                <div style={{ marginTop: "8px" }}>

                  <button onClick={() => handleStar(repo._id)}>
                    ⭐ Star / Unstar
                  </button>

                  <button
                    onClick={() => handleDelete(repo._id)}
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "#da3633",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    🗑 Delete
                  </button>

                </div>
              </div>
            ))
          ) : (
            <p>No repositories found.</p>
          )}
        </main>

        {/* Events */}
        <aside>
          <h3>Upcoming CodeVault Events</h3>
          <ul>
            <li><p>Tech Conference - Dec 15</p></li>
            <li><p>Developer Meetup - Dec 25</p></li>
            <li><p>React Summit - Jan 5</p></li>
          </ul>
        </aside>

      </section>
    </>
  );
};

export default Dashboard;

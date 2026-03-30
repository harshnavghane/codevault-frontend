// // 

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./profile.css";
// import Navbar from "../Navbar";
// import { UnderlineNav } from "@primer/react";
// import { BookIcon, RepoIcon } from "@primer/octicons-react";
// import HeatMapProfile from "./HeatMap";
// import { useAuth } from "../../authContext";

// const Profile = () => {
//   const navigate = useNavigate();
//   const { setCurrentUser } = useAuth();

//   const [userDetails, setUserDetails] = useState({ username: "username" });
//   const [starredRepos, setStarredRepos] = useState([]);

//   // 🔥 Fetch User Details
//   useEffect(() => {
//     const fetchUserDetails = async () => {
//       const userId = localStorage.getItem("userId");

//       if (userId) {
//         try {
//           const response = await axios.get(
//             `http://localhost:3002/userProfile/${userId}`
//           );
//           setUserDetails(response.data);
//         } catch (err) {
//           console.error("Cannot fetch user details: ", err);
//         }
//       }
//     };

//     fetchUserDetails();
//   }, []);

//   // ⭐ Fetch Starred Repositories
//   useEffect(() => {
//     const fetchStarredRepos = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const response = await fetch(
//           "http://localhost:3002/repo/starred",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await response.json();

//         if (response.ok) {
//           setStarredRepos(data.starredRepositories);
//         } else {
//           console.error("Failed to fetch starred repos");
//         }

//       } catch (error) {
//         console.error("Error fetching starred repos:", error);
//       }
//     };

//     fetchStarredRepos();
//   }, []);

//   return (
//     <>
//       <Navbar />

//       <UnderlineNav aria-label="Repository">
//         <UnderlineNav.Item
//           aria-current="page"
//           icon={BookIcon}
//           sx={{
//             backgroundColor: "transparent",
//             color: "white",
//             "&:hover": {
//               textDecoration: "underline",
//               color: "white",
//             },
//           }}
//         >
//           Overview
//         </UnderlineNav.Item>

//         <UnderlineNav.Item
//           icon={RepoIcon}
//           sx={{
//             backgroundColor: "transparent",
//             color: "whitesmoke",
//             "&:hover": {
//               textDecoration: "underline",
//               color: "white",
//             },
//           }}
//         >
//           Starred Repositories
//         </UnderlineNav.Item>
//       </UnderlineNav>

//       {/* Logout */}
//       <button
//         onClick={() => {
//           localStorage.removeItem("token");
//           localStorage.removeItem("userId");
//           setCurrentUser(null);
//           window.location.href = "/auth";
//         }}
//         style={{ position: "fixed", bottom: "50px", right: "50px" }}
//         id="logout"
//       >
//         Logout
//       </button>

//       <div className="profile-page-wrapper">
//         {/* Left Section */}
//         <div className="user-profile-section">
//           <div className="profile-image"></div>

//           <div className="name">
//             <h3>{userDetails.username}</h3>
//           </div>

//           <button className="follow-btn">Follow</button>

//           <div className="follower">
//             <p>10 Follower</p>
//             <p>3 Following</p>
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="heat-map-section">
//           <HeatMapProfile />

//           {/* ⭐ Starred Repos Section */}
//           <div style={{ marginTop: "40px" }}>
//             <h3>⭐ Starred Repositories</h3>

//             {starredRepos.length > 0 ? (
//               starredRepos.map((repo) => (
//                 <div
//                   key={repo._id}
//                   style={{
//                     border: "1px solid #333",
//                     padding: "10px",
//                     marginBottom: "10px",
//                     borderRadius: "8px",
//                   }}
//                 >
//                   <h4>{repo.name}</h4>
//                   <p>{repo.description}</p>
//                 </div>
//               ))
//             ) : (
//               <p>No starred repositories yet.</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Profile;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./profile.css";
import Navbar from "../Navbar";
import { UnderlineNav } from "@primer/react";
import { BookIcon, RepoIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const { setCurrentUser } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [userDetails, setUserDetails] = useState({ username: "username" });
  const [starredRepos, setStarredRepos] = useState([]);
  const [loadingStarred, setLoadingStarred] = useState(true);

  // 🔥 Fetch User Details
  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `http://localhost:3002/userProfile/${userId}`
          );
          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details:", err);
        }
      }
    };

    fetchUserDetails();
  }, []);

  // ⭐ Fetch Starred Repositories
  useEffect(() => {
    const fetchStarredRepos = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3002/repo/starred",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        console.log("Starred API response:", data); // 👈 CHECK THIS IN CONSOLE

        if (response.ok) {
          setStarredRepos(data.starredRepositories || []);
        } else {
          console.error("Starred fetch failed:", data);
        }

      } catch (error) {
        console.error("Error fetching starred repos:", error);
      } finally {
        setLoadingStarred(false);
      }
    };

    fetchStarredRepos();
  }, []);

  return (
    <>
      <Navbar />

      <UnderlineNav aria-label="Repository">
        <UnderlineNav.Item
          icon={BookIcon}
          aria-current={activeTab === "overview" ? "page" : undefined}
          onClick={() => setActiveTab("overview")}
          sx={{ color: "white" }}
        >
          Overview
        </UnderlineNav.Item>

        <UnderlineNav.Item
          icon={RepoIcon}
          aria-current={activeTab === "starred" ? "page" : undefined}
          onClick={() => setActiveTab("starred")}
          sx={{ color: "white" }}
        >
          Starred Repositories
        </UnderlineNav.Item>
      </UnderlineNav>

      {/* Logout */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          setCurrentUser(null);
          window.location.href = "/auth";
        }}
        style={{ position: "fixed", bottom: "50px", right: "50px" }}
        id="logout"
      >
        Logout
      </button>

      <div className="profile-page-wrapper">
        <div className="user-profile-section">
          <div className="profile-image"></div>

          <div className="name">
            <h3>{userDetails.username}</h3>
          </div>

          <button className="follow-btn">Follow</button>

          <div className="follower">
            <p>10 Follower</p>
            <p>3 Following</p>
          </div>
        </div>

        <div className="heat-map-section">

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div>
              <HeatMapProfile />
            </div>
          )}

          {/* STARRED TAB */}
          {activeTab === "starred" && (
            <div style={{ marginTop: "20px", width: "100%" }}>
              <h2 style={{ marginBottom: "20px" }}>
                ⭐ Starred Repositories
              </h2>

              {loadingStarred ? (
                <p>Loading...</p>
              ) : starredRepos.length === 0 ? (
                <p>No starred repositories yet.</p>
              ) : (
                starredRepos.map((repo) => (
                  <div
                    key={repo._id}
                    style={{
                      border: "1px solid #444",
                      padding: "15px",
                      marginBottom: "15px",
                      borderRadius: "8px",
                      backgroundColor: "#161b22",
                    }}
                  >
                    <h4>{repo.name}</h4>
                    <p>{repo.description}</p>
                  </div>
                ))
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default Profile;

import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  console.log("home user ===>", user);

  const logout = () => {

    console.log("logout clicked");

    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="home">

      <div className="navbar">

        <h2>Habiba App</h2>

        <button onClick={logout}>
          Logout
        </button>

      </div>

      <div className="hero">

        <div className="glass">

          <h1>
            Welcome {user?.name}
          </h1>

          <p>
            Your login signup system is working successfully with React Node MongoDB
          </p>

          <div className="boxes">

            <div className="box">
              <h2>Frontend</h2>
            </div>

            <div className="box">
              <h2>Backend</h2>
            </div>

            <div className="box">
              <h2>Database</h2>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;
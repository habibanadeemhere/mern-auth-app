import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email:"",
    password:""
  });

  const handleLogin = async () => {

    console.log("login user ===>", user);

    try {

      const response = await axios.post(
        "http://localhost:3000/api/login",
        user
      );

      console.log("login response ===>", response.data);

      if(response.data.status){
        localStorage.setItem("user", JSON.stringify(response.data.data));

        navigate("/home");
      }
      else{
        alert(response.data.message);
      }

    } catch (error) {
      console.log(error.message);
    }

  };

  return (
    <div className="main">

      <div className="card">

        <h1>Welcome Back</h1>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e)=>
            setUser({...user,email:e.target.value})
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e)=>
            setUser({...user,password:e.target.value})
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have account ?
          <Link to="/signup">
            Signup
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
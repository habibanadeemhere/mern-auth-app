import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name:"",
    email:"",
    password:""
  });

  const handleSignup = async () => {

    console.log("signup user ===>", user);

    try {

      const response = await axios.post(
        "http://localhost:3000/api/signup",
        user
      );

      console.log("signup response ===>", response.data);

      if(response.data.status){
        navigate("/");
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

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e)=>
            setUser({...user,name:e.target.value})
          }
        />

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

        <button onClick={handleSignup}>
          Signup
        </button>

        <p>
          Already have account ?
          <Link to="/">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;
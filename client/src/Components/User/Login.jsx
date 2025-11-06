
import { Form } from "react-router-dom"
import { useEffect, useState } from "react";
import { InputText } from 'primereact/inputtext';
import { InputMask } from "primereact/inputmask";
import { Password } from 'primereact/password';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { setCount, setRole } from "../../Store/UseSlice";
import { useSelector } from "react-redux"
import { jwtDecode } from "jwt-decode"

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate()
  const dispath=useDispatch()

  const updateRedax=async(token)=>{
    const { data } = await axios.get("http://localhost:2500/api/shoppingCart",{ headers: { "Authorization": `Bearer ${token}` } })
    dispath(setCount(data.length))
    const {role}=jwtDecode(token)
      dispath(setRole(role))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post("http://localhost:2500/api/auth/login",
        { username, password })
      console.log(data);
      localStorage.setItem("token",data.accessToken)
      updateRedax(data.accessToken)
      navigate("/")
    }
    catch (error) {
      // console.log(error+"lllll");
      console.error(error + "erroer");
    }
     useEffect(() => {
       
    }, [])
  };
  return (

    <div>
      <form onSubmit={handleSubmit}
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          height: "150vh",
          flexDirection: "column",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "50px"
        }}>
        <div style={{ position: "relative" }}> <h1 style={{ fontSize: "55px", position: 'relative', zIndex: "1" }}>

          Login
        </h1>
          <img src="kav.png" alt="description" style={{ height: '18px', position: 'absolute', zIndex: '0', left: "-25px", top: "90px" }} /></div>
          <img src='reka4.png' alt="descriaption" style={{ height: '80px', position: 'absolute', top: '180px', left: '15vw' }} />
            <img src='reka5.png' alt="descriaption" style={{ height: '80px', position: 'absolute', right: '3vw', top: '250px' }} />
            <img src='reka3.png' alt="descriaption" style={{ height: '150px', position: 'absolute', top: '500px', left: '3vw' }} />


        <p style={{ fontSize: "30px", textAlign: "center" }}> Welcome back!</p>
        <div className="card flex justify-content-center lable" >
          <div> UserName</div>
          <InputText className="input" required={true} value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>

        <div className="card flex justify-content-center lable">
          <div> Password</div>
          <Password className="input"  required={true} value={password} onChange={(e) => setPassword(e.target.value)} feedback={false}
            inputStyle={{ backgroundColor: "rgb(53, 50, 50) ", width: "28vw", borderRadius: "20PX",height:"50px",minWidth:"200px" }} toggleMask />
        </div>


        <Button icon="pi pi-arrow-right text-2xl" label=" send" severity="secondary" rounded
          style={{
            height: "60px",
            width: "180px",
            display: "flex",
            backgroundColor: isHovered ? "white" : "red",
            color: isHovered ? "red" : "white",
            padding: "25px",
            border: "none"
          }}
          onMouseEnter={() => setIsHovered(true)} // כאשר העכבר נכנס
          onMouseLeave={() => setIsHovered(false)}>

        </Button>
        <h2>Not register yet?  <Link to="/register" style={{ color: "red" }}> register</Link> </h2>
      </form>
    </div>
  )
}

export default Login

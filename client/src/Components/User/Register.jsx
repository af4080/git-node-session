
import { useState } from "react";
import { InputText } from 'primereact/inputtext';
import { InputMask } from "primereact/inputmask";
import { Password } from 'primereact/password';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import axios from 'axios';
import { Navigate, useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [verpassword, setVerPassword] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate()
  
  // const [role, setRole] = useState(null);
  // const roles = [
  //   { name: 'User', code: 'u' },
  //   { name: 'Admin', code: 'a' },
  // ]
  const handleSubmit = async (e) => {
    e.preventDefault()
    if(password!==verpassword)
      {
        alert("אימות סיסמא שגוי")
      }
      else{
    try {
      const { data } = await axios.post("http://localhost:2500/api/auth/register",
        { username, password, name, email, phone })
      console.log(data);
      navigate("/login")
    }
    catch (error) {
      // console.log(error+"lllll");
      console.error(error + "erroer");
    }

  }};

  // const  = (e) => {
  //   e.preventDefault();
  //   // כאן אתה יכול לבצע פעולה עם הנתונים, כמו שליחה לשרת
  //   console.log('Name:', name);
  //   // console.log('Email:', email);

  // };


  return (
    <>
      <form onSubmit={handleSubmit}
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          height: "150vh",
          flexDirection: "column",
          flexWrap: "wrap",
          gap: "10px",
          marginTop: "50px"
        }}>
        <div style={{ position: "relative" }}> <h1 style={{ fontSize: "55px", position: 'relative', zIndex: "1" }}>

          Register
        </h1>
        <img src="kav.png" alt="description" style={{ height: '25px', position: 'absolute', zIndex: '0', left: "-25px", top: "90px" }} /></div>
        <img src='reka4.png' alt="descriaption" style={{ height: '80px', position: 'absolute', top: '180px', left: '15vw' }} />
            <img src='reka5.png' alt="descriaption" style={{ height: '80px', position: 'absolute', right: '3vw', top: '250px' }} />
            <img src='reka3.png' alt="descriaption" style={{ height: '150px', position: 'absolute', top: '500px', left: '3vw' }} />
        <p style={{ fontSize: "30px", textAlign: "center" }}>New user?<br /> Welcome to our store</p>
        <div className="card flex justify-content-center lable" >
          <div>Name</div>
          <InputText className="input" required={true} value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="card flex justify-content-center lable" >
          <div>Phone</div>
          <InputMask className="input" required={true} mask="999-9999999" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div className="card flex justify-content-center lable" >
          <div>Email</div>
          <InputText className="input" required={true} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="card flex justify-content-center lable" >
          <div> UserName</div>
          <InputText className="input" required={true} value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div className="card flex justify-content-center lable"  >
          <div>Password</div>
          <Password className="input" required={true} value={password}
            onChange={(e) => setPassword(e.target.value)} toggleMask inputStyle={{ backgroundColor: "rgb(53, 50, 50) ", width: "28vw", borderRadius: "20PX" ,height:"50px",minWidth:"200px"}} />
        </div>

        <div className="card flex justify-content-center lable"  >
          <div>Password verification</div>
          <Password className="input" required={true} variant="filled" value={verpassword}
            onChange={(e) => setVerPassword(e.target.value)} feedback={false} tabIndex={1}
            inputStyle={{ backgroundColor: "rgb(53, 50, 50) ", width: "28vw", borderRadius: "20PX" ,minWidth:"200px"}} />
        </div>
{/* 
        <div className="card flex justify-content-center lable" >
          <div>Role</div>
          <Dropdown style={{ textAlign: "center" }} required={true} value={role} onChange={(e) => setRole(e.value)} options={roles} optionLabel="name"
            placeholder="user" className="w-full md:w-14rem input" />
        </div> */}


        <Button type="submit" icon="pi pi-arrow-right text-2xl" label=" send" severity="secondary" rounded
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
          onMouseLeave={() => setIsHovered(false)} >

        </Button>


      </form>
    </>
  );
};


export default Register
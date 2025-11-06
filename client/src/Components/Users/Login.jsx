import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from 'axios';
import { setCount, setRole } from "../../Store/UseSlice";
import { jwtDecode } from "jwt-decode";
import { Toast } from 'primereact/toast';
import { useRef } from 'react';
const Login = () => {
    const toast = useRef(null);
    const dispatch = useDispatch()
    const [isHovered, setIsHovered] = useState(false);
    const [username, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()

    const updateRedux = async (token) => {
        const { data } = await axios.get("http://localhost:1234/api/shoppingcart", { headers: { "Authorization": `Bearer ${token}` } });
        dispatch(setCount(data.length))
        const { role } = jwtDecode(token)
        dispatch(setRole(role))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post("http://localhost:1234/api/auth/login", { username, password })
            updateRedux(data.accessToken)
            localStorage.setItem("token", data.accessToken)
            navigate("/")
            console.log(data);
        }
        catch (error) {
            toast.current.show({ severity: 'warn', summary: 'Warning!', detail: 'User does not exist. please register', life: 3000 });
            alert('משתמש לא קיים, לחץ להרשמה!')
            navigate('/register')
        }
    };
    
    return (
        <>
            <img src='http://localhost:1234/reka4.png' alt="descriaption" style={{ height: '80px', position: 'absolute', top: '180px', left: '15vw' }} />
            <img src='http://localhost:1234/reka5.png' alt="descriaption" style={{ height: '80px', position: 'absolute', right: '3vw', top: '250px' }} />
            <img src='http://localhost:1234/reka3.png' alt="descriaption" style={{ height: '150px', position: 'absolute', top: '700px', left: '3vw' }} />
            <form onSubmit={handleSubmit} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%',
                flexWrap: 'wrap',
                gap: '15px',
                marginTop: '30px',
                height: '150vh'
            }}>
                <div style={{ position: 'relative'}}>
                    <h1 style={{ fontSize: '50px', position: 'relative', zIndex: '1' ,textAlign:'center'}}>Login</h1>
                    <img className="kav" src='http://localhost:1234/kav.png' alt="descriaption" style={{ height: '18px', position: 'absolute', top: '90px', zIndex: '0' }} />
                    <p style={{ fontSize: '25px',textAlign:'center'}}>Welcome back!</p>
                </div>
                
                <div className="card flex justify-content-center label">
                    <div>User Name</div>
                    <InputText className="input" required={true} value={username} onChange={(e) => setUserName(e.target.value)} />
                </div>
                <div className="card flex justify-content-center label">
                    <div>Password</div>
                    <Password required={true} value={password} onChange={(e) => setPassword(e.target.value)} feedback={false} tabIndex={1} toggleMask
                        inputStyle={{ backgroundColor: 'rgb(30, 30, 30)', width: '30vw', borderRadius: '30px', height: '50px', border: 'none', color: 'white', paddingLeft: '10px', minWidth: '250px' }} />
                </div>
                <Button icon="pi pi-arrow-right" label="Send" severity="secondary" rounded
                    style={{
                        backgroundColor: isHovered ? 'white' : 'red',
                        color: isHovered ? 'red' : 'white',
                        width: '180px',
                        height: '60px',
                        padding: '25px',
                        border: 'none'
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)} />
                <p>Not registered yet? <Link style={{ color: 'red' }} to='/Register'>Register</Link></p>

            </form>
        </>
    )
}

export default Login
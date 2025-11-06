import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputMask } from "primereact/inputmask";
import { Password } from 'primereact/password';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
const Register = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [verificationPassword, setVerificationPassword] = useState('');
    const [role, setRole] = useState('');
    const [isHovered, setIsHovered] = useState(false);
    const roles = [
        { name: 'User', code: 'U' },
        { name: 'Admin', code: 'A' }
    ];
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (password !== verificationPassword)
            alert("אימות סיסמא שגוי")
        else {
            
            try {
                await axios.post("http://localhost:1234/api/auth/register",
                    { username, password, name, email, phone, role })
                navigate("/login")
            }
            catch (error) {
                alert('שם משתמש קיים!')
            }
        }
    };

    return (
        <>
            <img src='http://localhost:1234/reka4.png' alt="descriaption" style={{ height: '80px', position: 'absolute', top: '180px', left: '15vw' }} />
            <img src='http://localhost:1234/reka5.png' alt="descriaption" style={{ height: '80px', position: 'absolute', right: '3vw', top: '300px' }} />
            <img src='http://localhost:1234/reka3.png' alt="descriaption" style={{ height: '150px', position: 'absolute', top: '800px', left: '3vw' }} />
            <form onSubmit={handleSubmit}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: '100%',
                    flexWrap: 'wrap',
                    gap: '15px',
                    marginTop: '30px',
                    height: '180vh'
                }}>
                <div style={{ position: 'relative' }}>
                    <h1 style={{ fontSize: '50px', position: 'relative', zIndex: '1' ,textAlign:"center"}}>Register</h1>
                    <img src='http://localhost:1234/kav.png' alt="descriaption" style={{ height: '25px', position: 'absolute', top: '85px', left: '0px', zIndex: '0' }} />
                    <p style={{ fontSize: '25px', textAlign: 'center' }}>New User?<br />
                    Welcome to our store</p>
                </div>


                <div className="card flex justify-content-center label">
                    <div>Name</div>
                    <InputText className="input" required={true} value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="card flex justify-content-center label">
                    <div>Phone</div>
                    <InputMask className="input" required={true} value={phone} onChange={(e) => setPhone(e.target.value)} mask="999-9999999" />
                </div>
                <div className="card flex justify-content-center label">
                    <div>Email</div>
                    <InputText className="input" required={true} type="email" email={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="card flex justify-content-center label">
                    <div>User Name</div>
                    <InputText className="input" required={true} value={username} onChange={(e) => setUserName(e.target.value)} />
                </div>
                <div className="card flex justify-content-center label">
                    <div>Password</div>
                    <Password className="input" required={true} value={password} onChange={(e) => setPassword(e.target.value)} toggleMask inputStyle={{ backgroundColor: 'rgb(30, 30, 30)', width: '30vw', borderRadius: '30px', height: '50px', border: 'none', color: 'white', paddingLeft: '10px' ,  minWidth: '250px'}} />
                </div>
                <div className="card flex justify-content-center label">
                    <div>Verification Password</div>
                    <Password className="input" required={true} variant="filled" value={verificationPassword} onChange={(e) => setVerificationPassword(e.target.value)} feedback={false} tabIndex={1} inputStyle={{ backgroundColor: 'rgb(30, 30, 30)', width: '30vw', borderRadius: '30px', height: '50px', border: 'none', color: 'white', paddingLeft: '10px' }} />
                </div>
                {/* <div className="card flex justify-content-center label">
                    <div>Role</div>
                    <Dropdown value={role} onChange={(e) => setRole(e.value)} options={roles} optionLabel="name"
                        className="w-full md:w-14rem input" />
                </div> */}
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
            </form>
        </>
    )
}

export default Register

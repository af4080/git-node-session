
const Footer = () => {
  return (
    <div style={{backgroundColor:'#585858',color:'white',height:'150px',display:"flex",alignItems:'center',justifyContent:"center",flexDirection:'column'}}>
       <div style={{display:'flex',alignItems:'center',gap:'30px'}}>
        <img src='http://localhost:1234/badats.png' alt="badats" style={{ width: '100px',height:'50px'}} />
        <img src='http://localhost:1234/logo.png' alt="description" style={{ width: '100px'}} />
       </div>
       <p>© All rights reserved to Big Bite 2025</p>
    </div>
  )
}

export default Footer
import { useParams } from "react-router-dom";
import Axios from "axios"
import { useState, useEffect,useRef  } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';


const SingleProudct = (id) => {
  // const { id } = useParams()
  const token = localStorage.getItem(("token"))
  const navigate=useNavigate()
  console.log(id);
  const [product, setProduct] = useState({})
  const [value, setValue] = useState(1);
  const toast = useRef(null);
  const fetchdata = async () => {
    const { data } = await Axios.get(`http://localhost:2500/api/pruodct/${id.id}`)
    console.log(data);
    setProduct(data)
  }
  useEffect(() => {
    fetchdata()
  }, [])

  const addtoShop= async (id) => {
    try {
      try{
        await Axios.put(`http://localhost:2500/api/shoppingCart`, { _id: id, amountAdd: value }, { headers: { "Authorization": `Bearer ${token.toString()}` } })
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
    
      }
      catch(error){
    const { data } = await Axios.post("http://localhost:2500/api/shoppingCart",{proudctId:id,amount:value}, { headers: { "Authorization": `Bearer ${token.toString()}` } })
    toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
      }
    } catch (error) {
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Could not add product to cart pleaze log in.', life: 3000 });
      navigate("/login")
     
    }
}

  return (
    <div className="flex justify-content-center">
    <Toast ref={toast} />
    <Card title={product.name} style={{ width: '30rem', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }} className="m-2">
      <img className="w-full shadow-2 border-round" src={`../${product.picture}`} alt={product.name} style={{ borderRadius: '10px 10px 0 0' }} />
      <div className="mt-3" style={{display:'flex',flexDirection:'column'}}>
        <div style={{display:'flex',alignItems:'center',flexDirection:'column'}}>
        <h3 style={{ color: '#555' }}>{product.description}</h3>
        <h5 style={{ color: '#2c3e50' }}>Price: <span style={{ fontWeight: 'bold' }}>${product.price}</span></h5>
        </div>
        <div className="flex align-items-center mt-3">
        <div className="flex-auto">
          <InputNumber inputStyle={{width:"50px",textAlign:"center"}}
              value={value} 
              min={1}
              max={100}
              onValueChange={(e) => setValue(e.value)} 
              showButtons 
              buttonLayout="horizontal"
              style={{width: '50px',height:'30px'}} 
              decrementButtonClassName="p-button-secondary" 
              incrementButtonClassName="p-button-secondary" 
              incrementButtonIcon="pi pi-plus" 
              decrementButtonIcon="pi pi-minus" 
          />
          </div>
          <p>total: {value*product.price}$</p>
          <Button 
            onClick={() => addtoShop(product._id)} 
            icon="pi pi-shopping-cart" 
            className="p-button-rounded ml-2" 
            disabled={product.inventoryStatus === 'OUTOFSTOCK'} 
            style={{ backgroundColor: 'gray', borderColor: 'gray'}}
          />
        </div>
      </div>
    </Card>
  </div>
  )
}

export default SingleProudct
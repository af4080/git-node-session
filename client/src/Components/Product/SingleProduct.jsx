//all
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';
// import { useNavigate } from "react-router-dom";
import { confirmDialog } from "primereact/confirmdialog";
import { useDispatch, useSelector } from "react-redux";
import { setCount} from "../../Store/UseSlice";

const SingleProduct = (id) => {
  const count = useSelector(store => store.UseSlice.count);
  const dispatch = useDispatch()
  // const toast = useRef(null);

  const accept = () => {
    toast.current.show({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
  };

  const reject = () => {
    toast.current.show({ severity: 'warn', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
  };

  const confirm1 = () => {
    confirmDialog({
      group: 'headless',
      message: 'Are you want to login?',
      header: 'You still logout ',
      icon: 'pi pi-user-edit',
      defaultFocus: 'accept',
      accept,
      reject
    });
  };
  const [prod, setProd] = useState({});
  const [amount, setAmount] = useState(1);
  const token = localStorage.getItem("token");
  const toast = useRef(null);

  const fetchData = async () => {
    const { data } = await axios.get(`http://localhost:1234/api/product/${id.id}`);
    setProd(data);
  };

  useEffect(() => {
    fetchData();
  }, []);


  const addToCart = async (prodId) => {
    try {
      try {
        await axios.put("http://localhost:1234/api/shoppingcart", { _Id: prodId, amountToAdd: amount }, { headers: { "Authorization": `Bearer ${token.toString()}` } });
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
      }
      catch (error) {
        const add = await axios.post("http://localhost:1234/api/shoppingcart", { productId: prodId, amount: amount }, { headers: { "Authorization": `Bearer ${token.toString()}` } });
        dispatch(setCount(count+1))
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
      }
    } catch (error) {
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Could not add product to cart.', life: 3000 });
      confirm1()
    }
  };

  return (
    <div className="flex justify-content-center">
      <Toast ref={toast} />
      <Card title={prod.name} style={{ width: '30rem', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }} className="m-2">
        <img className="w-full shadow-2 border-round" src={`http://localhost:1234/${prod.picture}`} alt={prod.name} style={{ borderRadius: '10px 10px 0 0' }} />
        <div className="mt-3" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
            <h3 style={{ color: '#555' }}>{prod.description}</h3>
            <h5 style={{ color: '#2c3e50' }}>Price: <span style={{ fontWeight: 'bold' }}>${prod.price}</span></h5>
          </div>
          <div className="flex align-items-center mt-3">
            <div className="flex-auto">
              <InputNumber
                value={amount}
                min={1}
                max={100}
                onValueChange={(e) => setAmount(e.value)}
                showButtons
                buttonLayout="horizontal"
                style={{ width: '50px', height: '30px' }}
                decrementButtonClassName="p-button-secondary"
                incrementButtonClassName="p-button-secondary"
                incrementButtonIcon="pi pi-plus"
                decrementButtonIcon="pi pi-minus"
                inputStyle={{ width: '50px', textAlign: 'center' }}
              />
            </div>
            <p>total: {amount * prod.price}$</p>
            <Button
              onClick={() => addToCart(prod._id)}
              icon="pi pi-shopping-cart"
              className="p-button-rounded ml-2"
              disabled={prod.inventoryStatus === 'OUTOFSTOCK'}
              style={{ backgroundColor: 'gray', borderColor: 'gray' }}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SingleProduct;








// //good
// // import { useParams } from "react-router-dom"
// import axios from "axios"
// import { useEffect, useState } from "react"
// import React from "react";
// import { InputNumber } from 'primereact/inputnumber';
// import { Button } from 'primereact/button';
// // import {useNavigate} from "react-router-dom"
// const SingleProduct = (id) => {
//   // const navigate=useNavigate()
//   // const {id}=useParams()
//   const [prod,setProd]=useState({})
//   const [amount, setAmount] = useState(1);
//   const token = localStorage.getItem("token").toString()
//   console.log(token);

//   const fetchData=async()=>{
//     const {data}=await axios.get(`http://localhost:1234/api/product/${id.id}`)
//     setProd(data)

// }
// useEffect(()=>{
//     fetchData()
// },[])

// const addToCart =async (prodId)=>{
//   const add =await axios.post("http://localhost:1234/api/shoppingcart",{productId:prodId,amount:amount},{ headers: { "Authorization": `Bearer ${token}` } })
//   console.log(add);
// }
//   return (
//     <div style={{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'center'}}>
//       <div style={{}}>
//       <h1>{prod.name}</h1>
//       <p>{prod.description}</p>
//       <h5>{prod.price}</h5>
//       <div className="card flex justify-content-center" style={{display:'flex',flexDirection:'row'}}>
//             <InputNumber min={1} value={amount} onValueChange={(e) => setAmount(e.value)} showButtons buttonLayout="vertical" style={{ width: '4rem' }}
//                     decrementButtonClassName="p-button-secondary" incrementButtonClassName="p-button-secondary" incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" />
//           <Button onClick={()=>addToCart(prod._id)} icon="pi pi-shopping-cart" className="p-button-rounded" disabled={prod.inventoryStatus === 'OUTOFSTOCK'}></Button>
//         </div>
//       </div>
//       <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`../${prod.picture}`} alt={prod.name} />
//     </div>
//   )
// }

// export default SingleProduct
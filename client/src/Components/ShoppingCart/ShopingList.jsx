import { useState, useEffect } from "react";
import axios from 'axios';
import { OrderList } from 'primereact/orderlist';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
const ShopingList = () => {
    const [products, setProducts] = useState([]);
    const [total,setTotal]=useState(0)
    const [value, setValue] = useState(1);
    // const [prod, setProd] = useState(null);

    const token = localStorage.getItem(("token"))
    console.log(token);

    const fetchdata = async () => {
        try{
        const { data } = await axios.get("http://localhost:2500/api/shoppingCart",{ headers: { "Authorization": `Bearer ${token.toString()}` } })
        console.log(data);
         setProducts(data)
                     let totalAmount = 0;
            data.forEach((p) => {
                if (p.proudctId && p.proudctId.price) { 
                    totalAmount += (p.proudctId.price * p.amount);
                }
            });
            setTotal(totalAmount);
        } catch (error) {
            console.error("error fetching data",error);
        
    }
    }
    
    const deleted=async (id) => {
        const { data } = await axios.delete(`http://localhost:2500/api/shoppingCart/${id}`, { headers: { "Authorization": `Bearer ${token.toString()}` } })
        fetchdata()
    }
    useEffect(() => {
        fetchdata()
    }, [])
    
    // const detailsProd= async (item)=>{
    //     const { data } = await axios.get(`http://localhost:2500/api/pruodct/${item.proudctId}`)
    //     console.log(data);
    //     setProd(data) 
    // }
    const itemTemplate = (item) => {
        return (
            <div className="flex flex-wrap p-2 align-items-center gap-3" >
                <img className="w-4rem shadow-2 flex-shrink-0 border-round" src={`../${item.proudctId.picture}`} alt={item.proudctId.name} />
                <div className="flex-1 flex flex-column gap-2 xl:mr-8">
                    <span className="font-bold">{item.proudctId.name}</span>
                    <div className="flex align-items-center gap-2">
                        <i className="pi pi-tag text-sm"></i>
                        <span>{item.proudctId.category}</span>
                    </div>
                </div>
                <p>amount:{item.amount}</p>
              
                <span className="font-bold text-900">${Number(item.proudctId.price)*item.amount}</span>
                <Button icon="pi pi-trash" rounded severity="danger" aria-label="Cancel" onClick={()=>deleted(item._id)} />            </div>
        );
    };
    return (
        <div>
          
        <div className="card xl:flex xl:justify-content-center">
        <OrderList  dataKey="id" value={products} onChange={(e) => setProducts(e.value)} itemTemplate={itemTemplate} filter filterBy="proudctId.name" header="Products" >
     
        </OrderList>
        
    </div>
    <p>total :{total}</p>
    </div>
    )
}

export default ShopingList
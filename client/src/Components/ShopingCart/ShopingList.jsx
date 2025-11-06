
import { useState, useEffect } from "react"
import axios from 'axios';
import { DataView } from 'primereact/dataview';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import { InputNumber } from 'primereact/inputnumber';
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCount} from "../../Store/UseSlice";


const ShopingList = () => {
    // const count = useSelector(store => store.UseSlice.count);
    const dispatch = useDispatch()

    const [isHovered, setIsHovered] = useState(false);
    const [products, setProducts] = useState([])
    const [total, setTotal] = useState(0)

    const token = localStorage.getItem("token")
    console.log(token);

    const fetchdata = async () => {
        try {
            const { data } = await axios.get("http://localhost:1234/api/shoppingcart", { headers: { "Authorization": `Bearer ${token.toString()}` } });
            console.log(data);
            setProducts(data);
            let totalAmount = 0;
            let sach=0;
            data.forEach((p) => {
                sach+=1
                if (p.productId && p.productId.price) {
                    totalAmount += (p.productId.price * p.amount);
                }
            });
            setTotal(totalAmount);
            // alert(sach)
            dispatch(setCount(sach))
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        setProducts([])
        fetchdata()
    }, [])

    const deletProd = async (id) => {
        const deleted = await axios.delete(`http://localhost:1234/api/shoppingcart/${id}`, { headers: { "Authorization": `Bearer ${token.toString()}` } })
        console.log(deleted);
        fetchdata()
    }

    const updateQty = async (id, amount) => {
        console.log();
        await axios.put("http://localhost:1234/api/shoppingcart", { _Id: id, amountToAdd: amount }, { headers: { "Authorization": `Bearer ${token.toString()}` } });
        // toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
        fetchdata()
    }

    const itemTemplate = (product, index) => {
        return (
            <div className="col-12" key={product.productId._id} style={{ backgroundColor: 'white', color: 'black' }}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`http://localhost:1234/${product.productId.picture}`} alt={product.productId.name} />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.productId.name}</div>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <span className="font-semibold">{product.productId.category}</span>
                                </span>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">${Number(product.productId.price) * product.amount}</span>
                            <Button icon="pi pi-trash" rounded severity="danger" aria-label="Cancel" onClick={() => deletProd(product._id)} />
                            {/* <InputNumber style inputId="minmax-buttons" value={product.amount} onValueChange={(e) => {
                                console.log(value+"value");
                                console.log(e.value+"e.value");
                                updateQty(product._id, e.value)}} 
                                mode="decimal" inputStyle={{width:"40px"}} showButtons min={1} max={100} />  */}

                            <InputNumber
                                inputId="minmax-buttons"
                                value={product.amount}
                                onValueChange={(e) => {
                                    const newValue = e.value;
                                    if (newValue !== undefined) {
                                        const change = newValue - product.amount; 
                                        updateQty(product.productId._id, change); 
                                    }
                                }}
                                mode="decimal"
                                inputStyle={{ width: "40px" ,textAlign:'center'}}
                                showButtons
                                // min={1}
                                max={100}
                            />






                            {/* <InputNumber 
                                value={product.amount}
                                onValueChange={(e) => {
                                    // setValue(e.value);
                                    if (e.originalEvent) {
                                        const isIncrement = e.originalEvent.target.classList.contains('pi-plus');
                                        console.log(isIncrement ? 'Increment button clicked' : 'Decrement button clicked');
                                        if (isIncrement)
                                            updateQty(product.productId._id, 1)
                                        else 
                                        updateQty(product.productId._id, -1)
                                    }
                                }}
                                showButtons
                                buttonLayout="vertical"
                                style={{ width: '4rem' }}
                                decrementButtonClassName="p-button-secondary"
                                incrementButtonClassName="p-button-secondary"
                                incrementButtonIcon="pi pi-plus"
                                decrementButtonIcon="pi pi-minus"
                            /> */}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const listTemplate = (items) => {
        if (!items || items.length === 0) return null;

        let list = items.map((product, index) => {
            return itemTemplate(product, index);
        });

        return <div className="grid grid-nogutter">{list}</div>;
    };

    return (
        <div className="card">
            {total!=0 ?<div style={{display:'flex',flexDirection:"column",alignItems:'center'}}>
            <span className="text-2xl font-semibold">Total to pay: {total}$</span>
            <div>Beyond payment 👇🏻</div>
            <DataView value={products} listTemplate={listTemplate} />
            {total!=0 &&<Button icon="pi pi-wallet" label="For payment" severity="secondary" rounded
                    style={{
                        backgroundColor: isHovered ? '#404040': 'red',
                        // color: isHovered ? 'red' : 'white',
                        width: '180px',
                        height: '60px',
                        padding: '25px',
                        border: 'none'
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)} />}
                    </div>:<div style={{display:'flex',flexDirection:"column",alignItems:'center',gap:'50px'}}><span className="text-2xl font-semibold">You have no products in your cart yet...</span>
                    </div>
                    }
        </div>
    )
}

export default ShopingList
import Axios, { all } from 'axios';
import { useParams } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';
//import { ProductService } from './service/ProductService';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import { Link } from "react-router-dom";
import { Dialog } from 'primereact/dialog';
import SingleProudct from './SingleProudct';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Toast } from 'primereact/toast';
import { Navigate, useNavigate } from "react-router-dom";

const ProudctList = () => {
  const { categoryProduct } = useParams()
  const [products, setProducts] = useState([]);
  const [layout, setLayout] = useState('grid');
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate()
  const [id, setId] = useState({});
  const toast = useRef(null);
  const token = localStorage.getItem(("token"))

  const fetchdata = async () => {
    try {
      const { data } = await Axios.get("http://localhost:2500/api/pruodct")
      if (categoryProduct === "All") {
        setProducts(data)
      }
      else {
        const filterPourdct = data.filter((prod) => {
          return prod.category === categoryProduct
        })
        setProducts(filterPourdct)
      }
    }
    catch (error) {
      <ProgressSpinner />

    }
  }

  useEffect(() => {
    fetchdata()
  }, [categoryProduct])

  if (!products || !products.length) {
    return (
      <div className="card flex justify-content-center">
        <ProgressSpinner />
      </div>
    )
  }

  // const addtoCartupdute = async (id) => {
  //   try {
  //     const { data } = await Axios.put(`http://localhost:2500/api/shoppingCart`, { _id: id, amountAdd: 1 }, { headers: { "Authorization": `Bearer ${token.toString()}` } })
  //     if (data)
  //       return data
  //   }
  //   catch {
  //     return false
  //   }

  // }

  const addtoShop = async (id) => {
    try {
      try{
        await Axios.put(`http://localhost:2500/api/shoppingCart`, { _id: id, amountAdd: 1 }, { headers: { "Authorization": `Bearer ${token.toString()}` } })
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });

      }
      catch(error){
 
        const { data } = await Axios.post("http://localhost:2500/api/shoppingCart", { proudctId: id, amount: 1 }, { headers: { "Authorization": `Bearer ${token.toString()}` } })
        console.log(data);
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
      }
    } catch (error) {
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Could not add product to cart pleaze log in.', life: 3000 });
      navigate("/login")
    }
  }
  ///////////
  const listItem = (product, index) => {
    return (
      <div className="col-12" key={product.id} style={{ backgroundColor: "black", color: "white" }}>
        <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })} >
          <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`../${product.picture}`} alt={product.name} />
          <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
            <div className="flex flex-column align-items-center sm:align-items-start gap-3">
              <div className="text-2xl font-bold text-900">{product.name}</div>
              <div className="card flex justify-content-center">

                <Button label="Show" icon="pi pi-external-link" onClick={() => {
                  setVisible(true)
                  setId(product._id)
                }} severity="secondary" />
                <Dialog visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}>
                  <SingleProudct id={id} />
                </Dialog>
              </div>
              {/* <Rating value={products.rating} readOnly cancel={false}></Rating> */}
              <div className="flex align-items-center gap-3">
                <span className="flex align-items-center gap-2">
                  <i className="pi pi-tag"></i>
                  <span className="font-semibold">{product.category}</span>
                </span>
              </div>
            </div>
            <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
              <span className="text-2xl font-semibold">${product.price}</span>
              <Button
                onClick={() => addtoShop(product._id)}
                icon="pi pi-shopping-cart"
                className="p-button-rounded ml-2"
                disabled={product.inventoryStatus === 'OUTOFSTOCK'}
                style={{ backgroundColor: 'gray', borderColor: 'gray' }}
              />            </div>
          </div>
        </div>
      </div>
    )
  }
  //////
  const gridItem = (product) => {
    return (
      <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product.id} style={{ backgroundColor: "black", color: "white" }}>
        <div className="p-4 border-1 surface-border surface-card border-round">
          <div className="flex flex-wrap align-items-center justify-content-between gap-2">
            <div className="flex align-items-center gap-2">
              <i className="pi pi-tag"></i>
              <span className="font-semibold">{product.category}</span>
            </div>
            {/* <Tag value={products.inventoryStatus} severity={getSeverity(product)}></Tag> */}
          </div>
          <div className="flex flex-column align-items-center gap-3 py-5">
            <img className="w-9 shadow-2 border-round" src={`../${product.picture}`} alt={product.name} />
            <div className="text-2xl font-bold">{product.name}</div>
            <div className="card flex justify-content-center">

              <Button label="Show" icon="pi pi-external-link" onClick={() => {
                setVisible(true)
                setId(product._id)
              }} severity="secondary" />
              <Dialog visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}>
                <SingleProudct id={id} />
              </Dialog>
            </div>
            <p>{product.description}</p>
            {/* <Rating value={products.rating} readOnly cancel={false}></Rating> */}
          </div>
          <div className="flex align-items-center justify-content-between">
            <span className="text-2xl font-semibold">${product.price}</span>
            <Button
              onClick={() => addtoShop(product._id)}
              icon="pi pi-shopping-cart"
              className="p-button-rounded ml-2"
              disabled={product.inventoryStatus === 'OUTOFSTOCK'}
              style={{ backgroundColor: 'gray', borderColor: 'gray' }}
              severity="secondary"
            />
          </div>
        </div>
      </div>
    )
  }
  //////
  const itemTemplate = (product, layout, index) => {
    if (!product) {
      return;
    }

    if (layout === 'list') return listItem(product, index);
    else if (layout === 'grid') return gridItem(product);
  };

  const listTemplate = (products, layout) => {
    return <div className="grid grid-nogutter">{products.map((product, index) => itemTemplate(product, layout, index))}</div>;
  };

  const header = () => {
    return (
      <div className="flex justify-content-end" style={{ backgroundColor: "black", color: "white" }}>
        <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
      </div>
    );
  };
  ///////////////

  return (
    <div className="card" style={{ display: "flex", justifyContent: "center" }}>
      <Toast ref={toast} />
      <DataView style={{ width: "70%", backgroundColor: "black" }} value={products} listTemplate={listTemplate} layout={layout} header={header()} />
    </div>

  )
}

export default ProudctList
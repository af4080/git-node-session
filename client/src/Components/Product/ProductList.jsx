import axios from 'axios';
import { useParams } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { classNames } from 'primereact/utils';
import { Dialog } from 'primereact/dialog';
import SingleProduct from './SingleProduct';
import { Toast } from 'primereact/toast';
import { ProgressSpinner } from 'primereact/progressspinner';
import { useNavigate } from "react-router-dom";
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { useDispatch, useSelector } from "react-redux";
import { setCount} from "../../Store/UseSlice";


const ProductList = () => {
  const count = useSelector(store => store.UseSlice.count);
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const accept = () => {
    toast.current.show({ severity: 'info', summary: '', detail: 'Please login', life: 3000 });
    navigate("/login")
  };

  const reject = () => {
    toast.current.show({ severity: 'warn', summary: 'Warning!', detail: 'You still logout', life: 3000 });
  };

  const confirm1 = () => {
    confirmDialog({
      group: 'headless',
      message: 'Are you want to login?',
      header: 'You still logout ',
      icon: 'pi pi-user',
      defaultFocus: 'accept',
      accept,
      reject
    });
  };
  const [visible, setVisible] = useState(false);
  const [id, setId] = useState();
  const { categoryProduct } = useParams();
  const [products, setProducts] = useState([]);
  const [layout, setLayout] = useState('grid');
  const toast = useRef(null);


  const token = localStorage.getItem("token");
  console.log(token);

  const fetchdata = async () => {
    try {
      const { data } = await axios.get("http://localhost:1234/api/product");
      if (categoryProduct === 'all') {
        setProducts(data);
      } else {
        const filterProducts = data.filter(prod => prod.category === categoryProduct);
        setProducts(filterProducts);
      }
    } catch (error) {
      // <ProgressSpinner />
    }
  }

  useEffect(() => {
    fetchdata();
  }, [categoryProduct]);

  const addToCart = async (prodId) => {
    try {
      try {
        await axios.put("http://localhost:1234/api/shoppingcart", { _Id: prodId, amountToAdd: 1 }, { headers: { "Authorization": `Bearer ${token.toString()}` } });
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
      }
      catch (error) {
        await axios.post("http://localhost:1234/api/shoppingcart", { productId: prodId, amount: 1 }, { headers: { "Authorization": `Bearer ${token.toString()}` } });
        dispatch(setCount(count+1))
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Product added to cart!', life: 3000 });
      }
    } catch (error) {
      confirm1()
    }
  };

  if (!products || !products.length) {
    return (
      <div className="card flex justify-content-center">
        <ProgressSpinner />
      </div>)
  }



  const listItem = (product, index) => {
    return (
      <div className="col-12" key={product.id} style={{ backgroundColor: 'black', color: 'white' }}>
        <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
          <div className="card flex justify-content-center">
            <Dialog visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}>
              <SingleProduct id={id} />
            </Dialog>
          </div>
          <Button style={{ backgroundColor: 'black', border: 'none' }} onClick={() => {
            setVisible(true);
            setId(product._id);
          }} >
            <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`http://localhost:1234/${product.picture}`} alt={product.name} />
          </Button>
          <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
            <div className="flex flex-column align-items-center sm:align-items-start gap-3">
              <div className="text-2xl font-bold text-900">{product.name}</div>
              <p>{product.description}</p>
              <div className="flex align-items-center gap-3">
                <span className="flex align-items-center gap-2">
                  <i className="pi pi-tag"></i>
                  <span className="font-semibold">{product.category}</span>
                </span>
              </div>
            </div>
            <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
              <span className="text-2xl font-semibold">${product.price}</span>
              <Button onClick={() => addToCart(product._id)} icon="pi pi-shopping-cart" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'}></Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const gridItem = (product) => {
    return (
      <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product.id} style={{ backgroundColor: 'black', color: 'white' }}>
        <div className="p-4 border-1 surface-border surface-card border-round">
          <div className="flex flex-wrap align-items-center justify-content-between gap-2">
            <div className="flex align-items-center gap-2">
              <i className="pi pi-tag"></i>
              <span className="font-semibold">{product.category}</span>
            </div>
          </div>
          <div className="flex flex-column align-items-center gap-3 py-5">
            <Button style={{ backgroundColor: 'black', border: 'black', padding: '0px', display: 'flex', justifyContent: 'center' }} onClick={() => {
              setVisible(true);
              setId(product._id);
            }}>
              <img className="w-9 shadow-2 border-round" src={`http://localhost:1234/${product.picture}`} alt={product.name} />
            </Button>
            <div className="text-2xl font-bold">{product.name}</div>

            <p>{product.description}</p>
            <div className="card flex justify-content-center">
              <Dialog visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}>
                <SingleProduct id={id} />
              </Dialog>
            </div>
          </div>
          <div className="flex align-items-center justify-content-between">
            <span className="text-2xl font-semibold">${product.price}</span>
            <Button onClick={() => addToCart(product._id)} style={{ backgroundColor: 'gray', border: 'white' }} icon="pi pi-shopping-cart" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'}></Button>
          </div>
        </div>

      </div>
    );
  };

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
      <div style={{ backgroundColor: '#00000000' }} className="flex justify-content-end">
        <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
      </div>
    );
  };

  return (
    <div className="card" style={{ display: "flex", justifyContent: "center", top: "100px"}}>
      <Toast ref={toast} />
      <DataView style={{ width: "70%" }} value={products} listTemplate={listTemplate} layout={layout} paginator rows={6} header={header()}/>
      <>
        <Toast ref={toast} />
        <ConfirmDialog style={{ backgroundColor: 'white' }}
          group="headless"
          content={({ headerRef, contentRef, footerRef, hide, message }) => (
            <div className="flex flex-column align-items-center p-5 surface-overlay border-round">
              <div className="border-circle bg-primary inline-flex justify-content-center align-items-center h-6rem w-6rem -mt-8">
                <i className="pi pi-users text-5xl" style={{ backgroundColor: 'gray', height: '80px', width: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}></i>
              </div>
              <span className="font-bold text-2xl block mb-2 mt-4" ref={headerRef}>
                {message.header}
              </span>
              <p className="mb-0" ref={contentRef}>
                {message.message}
              </p>
              <div className="flex align-items-center gap-2 mt-4" ref={footerRef}>
                <Button
                  label="login"
                  onClick={(event) => {
                    hide(event);
                    accept();
                  }}
                  className="w-8rem"
                ></Button>
                <Button
                  label="not now"
                  outlined
                  onClick={(event) => {
                    hide(event);
                    reject();
                  }}
                  className="w-8rem"
                ></Button>
              </div>
            </div>
          )}
        />
      </>
    </div>

  );
};

export default ProductList;

import React, { useState, useRef, useEffect } from 'react';
import { Toolbar } from 'primereact/toolbar';
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { Link } from 'react-router-dom';
import ShopingList from '../ShopingCart/ShopingList';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import { useNavigate } from "react-router-dom";
import { SplitButton } from 'primereact/splitbutton';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { Badge } from 'primereact/badge';
import { useDispatch} from "react-redux";
import { setCount} from "../../Store/UseSlice";

const Header = () => {
    const dispatch = useDispatch()
    const toast = useRef(null);
    const role = useSelector(store => store.UseSlice.role);
    const count = useSelector(store => store.UseSlice.count);
    const navigate = useNavigate();
    const [visible, setVisible] = useState(false);
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [isMenuVisible, setIsMenuVisible] = useState(true);

    //כניסת משתמשים
    const items1 = [
        {
            label: 'Register',
            icon: 'pi pi-user-plus',
            url: '/register'
        },
        {
            label: 'Login',
            icon: 'pi pi-user-edit',
            url: '/login'
        },
        {
            label: 'Logout',
            icon: 'pi pi-sign-out',
            command: () => {
                localStorage.clear('token')
                dispatch(setCount(0))
                setToken("")
                navigate("/")
            }
        }
    ]

    const items2 = [
        {
            label: 'All',
            url: '/products/all'
        },
        {
            label: 'Pizza',
            url: '/products/Pizza'
        },
        {
            label: 'Creamed',
            url: '/products/Creamed'
        },
        {
            label: 'Salads',
            url: '/products/Salads'
        },
        {
            label: 'Drinks',
            url: '/products/Drinks'
        }
    ];


    const accept = () => {
        toast.current.show({ severity: 'info', summary: '', detail: 'Please login', life: 3000 });
        navigate("/login")
    };

    const reject = () => {
        toast.current.show({ severity: 'warn', summary: 'Warning!', detail: 'You still logout', life: 3000 });
    };

    //כשעדיין לא רשום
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

    const handleResize = () => {
        setIsMenuVisible(window.innerWidth >= 768); // Change the breakpoint as needed
    };

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        handleResize(); // Check initial size
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // const toggleSidebar = () => {
    //     setVisible(!visible);
    // };

    return (
        <div className="card sticky top-0 z-2" style={{ backgroundColor: 'black' }}>
            {role === "Admin" && (
                <Link to="/admin">
                    <Button severity="secondary" aria-label="Cancel" style={{ position: 'absolute', top: '700px', width: '50px', borderTopLeftRadius: '0px', borderBottomLeftRadius: '0px', borderBottomRightRadius: '50%', borderTopRightRadius: '50%' }}>
                        <i className="pi pi-spin pi-cog" style={{ fontSize: '2rem' }}></i></Button>
                </Link>
            )}
            <Toolbar
                start={<img src='http://localhost:1234/logo.png' alt="description" style={{ width: '100%', height: '90px', marginLeft: '40px' }} />}
                center={isMenuVisible ? (
                    <div className="flex flex-wrap align-items-center gap-3">
                        {items2.map(item => (
                            <NavLink
                                key={item.label}
                                to={item.url}
                                className="link-button"
                                activeClassName="active"
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>
                ) : (
                    <SplitButton icon="pi pi-bars" model={items2} />
                )}
                end={(
                    <div className="flex align-items-start" style={{ height: '100px' }}>
                        <Link to="/home">
                            <Button icon="pi pi-home" className="p-button-text" style={{ backgroundColor: 'black', border: 'none' }} />
                        </Link>
                        <SplitButton icon="pi pi-user" model={items1} severity="contrast" />

                        <Button
                            icon="pi pi-shopping-cart"
                            onClick={() => {
                                setToken(token);
                                if (localStorage.getItem("token")) {
                                    setVisible(true);
                                } else {
                                    console.log(token);
                                    console.log(localStorage.getItem("token"));
                                    confirm1();
                                }
                            }}
                            style={{ backgroundColor: 'black', border: 'none', position: 'relative' }}
                        >
                            {count!=0 && <Badge value={count} style={{ position: 'absolute', top: '2px', right: '2px' ,backgroundColor:'red',color:'white'}} />}
                        </Button>
                    </div>
                )}

                className="bg-gray-900"
                style={{ borderRadius: '0rem', boxShadow: '0 0 100px rgba(250, 250, 250, 0.5)', height: '120px', border: 'none' }}
            />
            <Sidebar visible={visible} onHide={() => setVisible(false)} className="w-full md:w-20rem lg:w-30rem">
                <ShopingList />
            </Sidebar>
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
        </div>
    );
}

export default Header;
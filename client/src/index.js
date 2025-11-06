import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
// import reportWebVitals from './reportWebVitals';


import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import {configureStore} from '@reduxjs/toolkit'
import '../src/flag.css';
import {Provider} from 'react-redux'
import UseSlice from './Store/UseSlice'
// import 'primereact/resources/themes/mira/theme.css'
// import 'primereact/resources/themes/lara-light-teal/theme.css'
// import 'primereact/resources/themes/bootstrap4-light-purple/theme.css'
// import 'primereact/resources/themes/bootstrap4-dark-purple/theme.css'
const store=configureStore({
    reducer:{
        UseSlice
    }
})

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
        <Provider store={store}>
            <App />
        </Provider>
);

// reportWebVitals();

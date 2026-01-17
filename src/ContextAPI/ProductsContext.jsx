import React, { createContext, useEffect, useState } from 'react'
import FakeApi from '../ApiCalls/FakeApi'

export const ProductsContext = createContext();

const ProductsContextApi = ({ children }) => {
    const [Productsdata, setProductsdata] = useState([]);

    const setdata = async () => {
        const ProductsApi = await FakeApi();
        setProductsdata(ProductsApi.data);
    }
    
    useEffect(() => {
        setdata();
    }, [])

    return (
        <>
            <ProductsContext.Provider value={Productsdata}>
                {children}
            </ProductsContext.Provider>
        </>
    )
}

export default ProductsContextApi

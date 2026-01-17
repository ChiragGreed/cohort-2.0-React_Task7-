import React, { useContext } from 'react'
import { ProductsContext } from '../ContextAPI/ProductsContext';
import { useNavigate } from 'react-router-dom';

const Products = () => {
  const Products = useContext(ProductsContext);
  const navigate = useNavigate();
 
  const render = () => {

    if (Products.length > 0) {
      return Products.map((elem, idx) => {
        return <div key={idx} className='Product'>

          <div className='Product_image'>
            <img src={elem.images[0]} />
          </div>

          <div className='Product_info'>    
            <h3 className='Product_title'>{elem.title}</h3>
            
            <div className='Product_bottom'>
              <h3 className='Product_price'>${elem.price}</h3>
              <button key={idx} onClick={()=>{navigate(`/Products/${idx}/Detail`)}} className='View_more_button'><i className="ri-arrow-right-up-line"></i></button>
            </div>
          </div>

        </div>
      })
    }
    else {
      return <h2>Fetching data...</h2>
    }
  }

  return (
    <div className="AllProducts">
      <i onClick={()=>{navigate('/')}} id="Home_back_button" className="ri-arrow-go-back-line Back_button"></i>
      {render()}
    </div>
  )
}

export default Products

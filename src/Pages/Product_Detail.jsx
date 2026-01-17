import { useContext } from "react"
import { ProductsContext } from "../ContextAPI/ProductsContext";
import { useNavigate, useParams } from "react-router-dom";

const Product_Detail = () => {
  const Product = useContext(ProductsContext);
  const Params = useParams();
  const routeId = Number(Params.id);
  const navigate = useNavigate();

  const render = () => {
    if (Product.length > 0) {
      const Selected = Product.find((elem, index) => { return index == routeId });
      
      return <div className="Selected_Product">
        <div className="Selected_Product_Images">
          {Selected.images.map((elem, idx) => { return <img key={idx} src={elem} /> })}
        </div>

        <div className="Selected_Product_info">
          <h2 className='Selected_Product_title'>{Selected.title}</h2>
          <h3 className='Selected_Product_price'>${Selected.price}</h3>
          <p className="Selected_Product_discription">{Selected.description}</p>
        </div>

        <div className="Buying_buttons">
          <button className="Order_button">Order Now</button>
          <button className="AddCart_button">Add to cart</button>
        </div>
      </div>
    }
    else {
      return <h2>Fetching data..."</h2>
    }
  }

  return (
    <div className="Product_Detail">
      <i onClick={() => { navigate('/Products') }} className="ri-arrow-go-back-line Back_button"></i>
      {render()}
    </div>
  )
}


export default Product_Detail

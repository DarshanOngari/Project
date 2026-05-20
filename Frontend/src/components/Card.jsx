import { FaEye,FaStar } from "react-icons/fa"
import Button from "./Button"
import { Link } from "react-router-dom"

const Card = ({imgUrl,title,brand,price,category,id,handdleAddtoCart}) =>{
    return(
        <>
            <div className="card">
                <div className="category">
                    <span>{category}</span>
                </div>
                <div className="viewicon">
                    <Link to={`/products/${id}`}>
                    <FaEye />
                    </Link>
                </div>
                <div className="image">
                    <img src={imgUrl} alt="Image" height="250px" />
                </div>
                <div className="product">
                    <h3>{title}</h3>
                    <h3>{brand}</h3>
                    <span>${price}</span>
                    <div>
                    <FaStar className='star'/>
                    <FaStar className='star'/>
                    <FaStar className='star'/>
                    <FaStar className='star'/>
                    </div>
                    <Button className={"card-btn"} title={"Add to Cart"} onClick={handdleAddtoCart}/>
                </div>
            </div>
        </>
    )
}

export default Card
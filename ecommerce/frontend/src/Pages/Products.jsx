import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams} from 'react-router-dom';
import Breadcrum from '../Components/Breadcrum/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';
import data_product from '../Components/Assets/data';



const Products = () => {
   const {all_product}=useContext(ShopContext);
   const {productId}=useParams(); 
   let product=all_product.find((e) => e.id===Number(productId));
   if(product){

   }else{
product=data_product.find((e) => e.id===Number(productId));
   }
  return (
    <div>
      <Breadcrum  product={product}  />
      <ProductDisplay product={product} />
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  )
}

export default Products

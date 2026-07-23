

import { createSelector } from '@reduxjs/toolkit'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './productSlice'

const ProductList = ()=> {

    const dispach = useDispatch()
    const {products, loading, error} = useSelector((state)=> state.products)

    useEffect(()=> {
        dispach(fetchProducts())
    }, [dispach])


  return (
    <div>

        {loading && <h3>Loading...</h3>}
        {error && <h3>Error: {error}</h3>}

        <div className='product-list'>
            {products.map((product)=> (
                <div className='card' key={product.id}>
                    <img src={product.image} alt="" />
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <h3>{product.price}</h3>

                </div>
            ))}
        </div>
      
    </div>
  )
}

export default ProductList

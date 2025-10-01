import { useNavigate } from 'react-router-dom'
import ProductTable from '../Components/ProductTable';

const Products = () => {

    const navigate = useNavigate();
  return (
    <>
      <div className='container mx-auto '>
      <div className='pt-40 flex justify-between my-4'>
        <div><h1 className='font-bold text-4xl'>Products Data</h1></div>
        <button  type='button' className='text-white bg-blue-500 hover-bg-blue-800 focus:ring-4 focus:ring-ornage-300 font-medium p-2 rounded-md'
          onClick={() => navigate('/add-product')} >
          + Add Product
        </button>
      </div>

    
      <ProductTable />
    </div>
    </>
  )
}

export default Products


import { Route, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './pages/Website/Home/HomePage';
import Login from './Auth/Login';
import Register from './Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Users from './pages/Dashboard/Users';
import RequireAuth from './Auth/RequireAuth';
import UpdateUser from './pages/Dashboard/UpdateUser';
import Writer from './pages/Dashboard/Writer';
import ForbiddenPage from './Auth/403';
import AddUser from './pages/Dashboard/AddUser';
import NotFound404 from './Auth/404';
import RequirBack from './Auth/RequireBack';
import Categories from './pages/Dashboard/Categories';
import AddCategory from './pages/Dashboard/AddCategory';
import UpdateCategory from './pages/Dashboard/UpdateCategory';
import Products from './pages/Dashboard/Products';
import AddProduct from './pages/Dashboard/AddProduct';
import UpdateProduct from './pages/Dashboard/UpdateProduct';
import Website from './pages/Website/Website';
import CategoriesHome from './pages/Website/Categories/Categories';
import ProductDetail from './pages/Website/Products/ProductDetail/ProductDetail';

function App() {
  return (
    <Routes> 

      {/* public routes  */}
      <Route element={<Website />}>
        <Route path='/' element={<HomePage />}/>
        <Route path='categories' element={<CategoriesHome />}/>
        <Route path='product/:id' element={<ProductDetail />}/>
      
      </Route>
      


      <Route element={<RequirBack />}>
        <Route path='/register' element={<Register />}/>
        <Route path='/Login' element={<Login />}/>
      </Route>


      <Route path='/*' element={<NotFound404 />}/>

      {/* Dashboard Routes */}
      <Route element={<RequireAuth AllowedRole={["1996", "1995", "2001", "1999"]} />}>

        <Route path='/dashboard' element={<Dashboard />}>
        <Route element={<RequireAuth AllowedRole={["1995"]}/>}>
          <Route path='users' element={<Users />}/>
          <Route path='adduser' element={<AddUser />}/>
          <Route path='users/:id' element={<UpdateUser />}/>


          <Route path='products' element={<Products />} />
          <Route path='products/:id' element={<UpdateProduct />} />
          <Route path='addproduct' element={<AddProduct />} />
        </Route>
          

        <Route element={<RequireAuth AllowedRole={["1995", "1999"]} />}>
          <Route path='category' element={<Categories />}/>
          <Route path='addcategory' element={<AddCategory />}/>
          <Route path='category/:id' element={<UpdateCategory />}/>
        </Route>


        <Route element={<RequireAuth AllowedRole={["1996", "1995", "2001"]}/>}>
          <Route path='writer' element={<Writer />}/>
        </Route>
        </Route>
      </Route>
      


      
    </Routes>
  );
}

export default App;

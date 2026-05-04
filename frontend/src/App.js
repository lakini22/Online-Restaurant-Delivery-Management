import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Item from './ItemComponent/item';
import ItemDetails from './ItemComponent/Itemdetails';
import ItemRepoart from './ItemComponent/ItemRepoart';
import UpdateItem from './ItemComponent/UpdateItem';
import Sidebar from './component/SideBar';

import AddDiscount from './discount_componenet/adddiscount';
import DiscountDetails from './discount_componenet/discountdetails';
import UpdateDiscount from './discount_componenet/updatediscount';
import DiscountDashboard from './discount_componenet/discount_dashboard';

import AddPayment from './CustomerComponent/addpayment';
import PaymentDetails from './CustomerComponent/paymentdetails';
import UpdatePayment from './CustomerComponent/UpdatePayment';

import AddSupplier from './supplier_component/addSupplier';
import AllSupplier from './supplier_component/allsupplier';
import UpdateSupplier from './supplier_component/updatesupplier';

import SupplierDashBoard from './supplier_component/supplierDashBoard';
import PlaceOrder from './supplier_order_comonent/placeOrder';
import AllOrders from './supplier_order_comonent/allOrders';
import UpdateOrdersupplier from './supplier_order_comonent/updateOrder';
import StockNotifications from './supplier_order_comonent/requestStock';

import Order from './OrderComponent/order';
import OrderDetails from './OrderComponent/Orderdetails';
import UpdateOrder from './OrderComponent/UpdateOrder';
import OrderRepoart from './OrderComponent/OrderReport';

import Driver from './Driver  Component/driver';
import DriverDetails from './Driver  Component/Driverdetails';
import Updatedriver from './Driver  Component/UpdateDriver';
import DriverRepoart from './Driver  Component/Repoart';
import ItemShow from './clientComponent/Item';
import ItemDetailShow from './clientComponent/ItemDetailsShow';

import AddStock from './stockmanager_component/AddStock';
import AllStocks from './stockmanager_component/AllStock';
import UpdateStock from './stockmanager_component/UpdateStock';
import StockDashBoard from './stockmanager_component/StockReport';
import Header from './stockmanager_component/Header';

//Offers
import OffersShow from './clientComponent/offers';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Route for ItemShow without Sidebar */}
          <Route path='/item' element={<ItemShow />} />
          <Route path='/itemdetailshow/:id' element={<ItemDetailShow />} />
          <Route path='/addpayment' element={<AddPayment />} />
          <Route path="/offersView" element={<OffersShow />} />  

          {/* Main layout with Sidebar */}
          <Route path='/*' element={
            <div className="main-content">
              <Sidebar />
              <div className="content">
                <Routes>
                  <Route path='/additem' element={<Item />} />
                  <Route path='/itemdetails' element={<ItemDetails />} />
                  <Route path='/itemupdate/:id' element={<UpdateItem />} />
                  <Route path='/itemDashboard' element={<ItemRepoart />} />

                  <Route path="/discountDashboard" element={<DiscountDashboard />} />
                  <Route path="/adddiscount" element={<AddDiscount />} />
                  <Route path="/discountdetails" element={<DiscountDetails />} />
                  <Route path="/update_discount/:id" element={<UpdateDiscount />} />

                  
                  <Route path='/paymentdetails' element={<PaymentDetails />} />
                  <Route path='/updateorder_payment/:id' element={<UpdatePayment />} />

                  <Route path="/addsupplier" element={<AddSupplier />} />
                  <Route path="/suppliers" element={<AllSupplier />} />
                  <Route path="/update/:id" element={<UpdateSupplier />} />
                  <Route path="/count" element={<SupplierDashBoard />} />
                  <Route path="/order/:id" element={<PlaceOrder />} />
                  <Route path="/allorders" element={<AllOrders />} />
                  <Route path="/requestStock" element={<StockNotifications />} />
                  <Route path="/updateorder/:id" element={<UpdateOrdersupplier />} />

                  <Route path='/addorder' element={<Order />} />
                  <Route path='/orderdetails' element={<OrderDetails />} />
                  <Route path='/orderupdate/:id' element={<UpdateOrder />} />
                  <Route path='/orderrepoart' element={<OrderRepoart />} />

                  <Route path='/adddriver' element={<Driver />} />
                  <Route path='/driverdetails' element={<DriverDetails />} />
                  <Route path='/driverupdate/:id' element={<Updatedriver />} />
                  <Route path='/driverrepoart' element={<DriverRepoart />} />

                  <Route path="/addstock" element={<AddStock />} />
                  <Route path="/allstocks" element={<AllStocks />} />
                  <Route path="/updatestock/:id" element={<UpdateStock />} />
                  <Route path="/stockdashboard" element={<StockDashBoard />} />    
                               
                </Routes>
              </div>
            </div>
          } />
        </Routes>
      </Router>
    </div>
  );
}

export default App;

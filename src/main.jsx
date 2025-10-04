import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx'
import Header from './Components/Header.jsx'
import Footer from './Components/Footer.jsx'
import About from './About.jsx'
import Addposting from './Addposting.jsx'
import Companies from './Companies.jsx'
import Blog from './Blog.jsx'
import Profile from './Profile.jsx'
import VisaCategories from './VisaCategories.jsx'
import Contact from './Contact.jsx'
import Dashboard from './Dashboard.jsx'
import MyListing from './MyListing.jsx'
import PostListing from './PostListing.jsx'
import Inbox from './Inbox.jsx'
import Settings from './Settings.jsx'
import BuyProducts from './BuyProducts.jsx'
import OrderHistory from './OrderHistory.jsx'
import Login from './Login.jsx'
import Register from './Register.jsx'
import BusinessProfile from './BusinessProfie.jsx'
import Addpostdetailpage from './Addpostdetailpage.jsx'
import Companiesdetailpage from './Companiesdetailpage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<App />} />
        <Route path="About" element={<About />} />
        <Route path="Addposting" element={<Addposting />} />
        <Route path="Companies" element={<Companies />} />
        <Route path="Blog" element={<Blog />} />
        <Route path="Profile" element={<Profile />} />
        <Route path="VisaCategories" element={<VisaCategories />} />
        <Route path="Contact" element={<Contact />} />
        <Route path="Dashboard" element={<Dashboard />} />
        <Route path="MyListing" element={<MyListing />} />
        <Route path="PostListing" element={<PostListing />} />
        <Route path="Inbox" element={<Inbox />} />
        <Route path="Settings" element={<Settings />} />
        <Route path="BuyProducts" element={<BuyProducts />} />
        <Route path="OrderHistory" element={<OrderHistory />} />
        <Route path="Login" element={<Login />} />
        <Route path="Register" element={<Register />} />
        <Route path="BusinessProfile" element={<BusinessProfile />} />
        <Route path="Addpostdetailpage" element={<Addpostdetailpage />} />
        <Route path="Companiesdetailpage" element={<Companiesdetailpage />} />


      </Routes>

      <Footer />
    </BrowserRouter>
  </StrictMode>
)

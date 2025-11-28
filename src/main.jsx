import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import Service from './pages/Service.jsx'
import Contact from './pages/Contact.jsx'
import Header from './components/Header.jsx'
import CreateArticlePage from './pages/CreateArticlePage.jsx'
import UpdateArticlePage from './pages/UpdateArticlePage.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NotFound from './pages/NotFound.jsx'


createRoot(document.getElementById('root')).render(


  <StrictMode>
    <BrowserRouter>
    <Header/>
    <ToastContainer />
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service" element={<Service/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/articles/create" element={<CreateArticlePage/>}/>
        <Route path="/articles/:id/edit" element={<UpdateArticlePage/>} />
        <Route path="/articles/:id" element={<ArticlePage/>}/>
        <Route path="*" element={<NotFound/>} />
      </Routes>

      </main>
      
    </BrowserRouter>
  </StrictMode>,
)

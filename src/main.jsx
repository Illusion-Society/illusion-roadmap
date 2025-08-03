import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './Pages/Home/Home.jsx'
import List from './Pages/Roadmaps/List.jsx'
import Programming from './Pages/Roadmaps/Roadmaps/Programming/Programming.jsx'
import About from './Pages/About/About.jsx'
import Signup from './Pages/Signup/Signup.jsx'
import Login from './Pages/Login/Login.jsx'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>

				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/signup" element={<Signup />} />
				<Route path="/login" element={<Login />} />

				<Route path="/roadmaps" element={<List />} />

				<Route path="/roadmaps/programming" element={<Programming />} />

			</Routes>
		</BrowserRouter>
	</StrictMode>
)

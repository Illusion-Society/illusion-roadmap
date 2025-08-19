import React from 'react';
import './home.css';
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

function Home() {
	return (
		<div className="home-container">
			<Navbar />

			<div className="main-hero">
				<div className="hero-content">
					<div className="title-container">
						<h1 className="title-line purple-gradient">ILLUSION</h1>
						<h1 className="title-line">ROADMAPS</h1>
					</div>
					<p className="hero-subtitle">Diversos guias de aprendizado na área de tecnologia.</p>
					<button className="hero-button">
						Ver Roadmaps
					</button>
				</div>
			</div>

			<div className="roadmaps-section">
				<div className="section-header">
					<h2>📅</h2>
					<h2>Roadmaps</h2>
				</div>
				<div className="divider"></div>
			</div>

			<div className="faq-section">
				<h2 className="faq-title">PERGUNTAS FREQUENTES</h2>
				<div className="faq-container">
					<div className="faq-item">
						<div className="faq-icon">○</div>
						<p>O que são roadmaps?</p>
					</div>
					<div className="faq-item">
						<div className="faq-icon">✓</div>
						<p>Por que usar roadmaps?</p>
					</div>
					<div className="faq-item">
						<div className="faq-icon">✓</div>
						<p>Como saber em qual área devo me aprofundar?</p>
					</div>
					<div className="faq-item">
						<div className="faq-icon">✓</div>
						<p>É possível seguir mais de um roadmap ao mesmo tempo?</p>
					</div>
				</div>
			</div>

			<Footer />


		</div>
	);
}

export default Home;
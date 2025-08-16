import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

function Home() {
	return (
		<div>
			<Navbar/>
			<div className="main">
				<h1>ILLUSION</h1>
				<h1>ROADMAPS</h1>
				<p>Diversos guias de aprendizado na área de tecnologia.</p>
				<button><svg></svg>Roadmaps</button>
			</div>

			<div className="perguntas">
				<h1>PERGUNTAS FREQUENTES</h1>
				<p>O que são roadmaps?</p>
				<p>Por que usar </p>
				<p>Como saber em qual área devo me aprofundar?</p>
				<p>É possível seguir mais de um roadmap ao mesmo tempo?</p>
			</div>

			<Footer />

		</div>
	);
}

export default Home;

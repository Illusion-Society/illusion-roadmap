import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

function List() {
	return (
		<div>
			<Navbar />
			<div className="main">
				<h1>ILLUSION ROADMAPS</h1>
				<p>Diversos guias de aprendizado na área de tecnologia.</p>

			</div>
			<div className="grid">
				<button>Desenvolvimento Web</button>
				<button>Ai e Dados</button>
				<button>Segurança Cibernética</button>
				<button>Banco de Dados</button>
				<button>Game Development</button>
				<button>Programação</button>
				<button>Inovações Tech</button>
				<button>Mobile Development</button>
				<button>Hardware</button>
			</div>

			<Footer/>
		</div>
	);
}

export default List;

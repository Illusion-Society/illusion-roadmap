function Navbar(){
	return(
		<div className="navbar">
			<img src="logo" />
			<a>Roadmaps</a>
			<a>Comunidade</a>
			<a>Desenvolvedores</a>
			<button>
				<svg></svg>
				Cadastre-se
			</button>
			<button>
				<svg></svg>
				Acessar minha conta
			</button>
		</div>
	)
}

function Footer(){
	return(
		<div>
			<p>@2025 Illusion Society.</p>
			<p>Todos os direitos reservados.</p>
		</div>
	)
}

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

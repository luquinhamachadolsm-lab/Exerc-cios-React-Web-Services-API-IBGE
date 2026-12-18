const { useEffect, useState } = React;

function DimensoesDaTela() {
  const [largura, setLargura] = useState(window.innerWidth);
  const [altura, setAltura] = useState(window.innerHeight);

  useEffect(() => {
    function atualizarDimensoes() {
      setLargura(window.innerWidth);
      setAltura(window.innerHeight);
    }

    window.addEventListener("resize", atualizarDimensoes);

    return () => {
      window.removeEventListener("resize", atualizarDimensoes);
    };
  }, []);

  return (
    <section>
      <h2>Dimensoes da tela</h2>
      <p>Largura da tela: {largura}px</p>
      <p>Altura da tela: {altura}px</p>
    </section>
  );
}

function NomeComTimeout() {
  const [mostrarNome, setMostrarNome] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setMostrarNome(true);
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section>
      <h2>Nome com setTimeout</h2>
      {mostrarNome && <p>Lucas</p>}
    </section>
  );
}

function ListaComInterval() {
  const [contador, setContador] = useState(0);
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setContador((valorAtual) => valorAtual + 1);
      setLista((itensAtuais) => [
        ...itensAtuais,
        `${itensAtuais.length + 1} - Lucas`,
      ]);
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <section>
      <h2>Lista com setInterval</h2>
      <p>Total de itens: {lista.length}</p>
      <ul>
        {lista.map((item, indice) => (
          <li key={indice}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function EstadosIBGE() {
  const [estados, setEstados] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      "https://servicodados.ibge.gov.br/api/v1/localidades/estados",
      { signal: controller.signal }
    )
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Erro ao buscar os estados");
        }
        return resposta.json();
      })
      .then((dados) => {
        const estadosOrdenados = dados.sort((a, b) =>
          a.nome.localeCompare(b.nome, "pt-BR")
        );
        setEstados(estadosOrdenados);
      })
      .catch((erroBusca) => {
        if (erroBusca.name !== "AbortError") {
          setErro(erroBusca.message);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <section>
      <h2>Estados brasileiros - API IBGE</h2>
      {erro && <p>{erro}</p>}
      {estados.length === 0 && !erro && <p>Carregando estados...</p>}
      <ul>
        {estados.map((estado) => (
          <li key={estado.id}>
            {estado.nome} ({estado.sigla})
          </li>
        ))}
      </ul>
    </section>
  );
}

function App() {
  return (
    <>
      <h1>Exercicios - React Hooks</h1>
      <DimensoesDaTela />
      <NomeComTimeout />
      <ListaComInterval />
      <EstadosIBGE />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

const cidades = [
  { nome: "Rio de Janeiro", populacao: 6000000 },
  { nome: "Sao Paulo", populacao: 12000000 },
  { nome: "Caieiras", populacao: 90000 }
]
const cidadesNome = cidades.map(cidade => cidade.nome)

console.log(cidadesNome)

const carros = [
];

const index = (req, res) => {
  res.render("index15", { carros });
};
const create = (req, res) => {
  res.render("create15");
};

const store = (req, res) => {
  const { marca } = req.body;
  const nuevoCarro = {
    id: carros.length + 1,
    marca,
  };
  carros.push(nuevoCarro);
};

const show = (req, res) => {
  const { id } = req.params;
  const carro = carros.find(c => c.id === parseInt(id));
  if (!carro) {
    return res.status(404).send("Carro no encontrado");
  }
  res.render("show15", { carro });
};

module.exports = {index, create, store, show};

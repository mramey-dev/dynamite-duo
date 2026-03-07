export const database = {
  heroes: [
    {
      id: 1,
      name: "Dynoguy",
      power: "Fire blasts",
    },
    {
      id: 2,
      name: "Hyperspeed",
      power: "Super speed",
    },
  ],

  villains: [
    {
      id: 1,
      name: "Magneto",
      power: "",
    },
    {
      id: 2,
      name: "",
      power: "",
    },
    {
      id: 3,
      name: "",
      power: "",
    },
  ],
};

export const getVillains = () => {
  return structuredClone(database.villains);
};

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
    {
      id: 3,
      name: "Nebula",
      power: "Cosmic Blast",
    },
  ],

  villains: [
    {
      id: 1,
      name: "Night Viper",
      power: "Venom Strike",
    },
    {
      id: 2,
      name: "Iron Phantom",
      power: "Phase Shift",
    },
    {
      id: 3,
      name: "Shockwave",
      power: "Sonic Blast",
    },
  ],
};

export const getVillains = () => {
  return structuredClone(database.villains);
};
export const getHeroes = () => {
  return structuredClone(database.heroes);
};

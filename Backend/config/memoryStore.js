const memoryStore = {
  crops: [
    { _id: "1", name: "Wheat (HD-2967)", soil: "Loamy Soil", fertilizer: "NPK 120:60:40", status: "Healthy Growth" },
    { _id: "2", name: "Basmati Rice", soil: "Clay Loam", fertilizer: "Urea + Zinc Sulphate", status: "Irrigated" },
    { _id: "3", name: "Maize (Hybrid)", soil: "Well-Drained Sandy Loam", fertilizer: "DAP + Potash", status: "Vegetative Stage" },
    { _id: "4", name: "Soybean", soil: "Black Cotton Soil", fertilizer: "Rhizobium + SSP", status: "Ready for Harvest" }
  ],
  contacts: [],
  users: [],
  nextId: 5
};

module.exports = memoryStore;

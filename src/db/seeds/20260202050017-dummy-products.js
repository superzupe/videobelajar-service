"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    const products = [
      {
        title: "JavaScript Dasar",
        description:
          "Belajar dasar JavaScript dari nol sampai paham konsep fundamental.",
        category: "programming",
        price: 150000,
      },
      {
        title: "Node.js & Express",
        description: "Membangun REST API menggunakan Node.js dan Express.js.",
        category: "backend",
        price: 250000,
      },
      {
        title: "Sequelize ORM",
        description:
          "Mengelola database SQL dengan Sequelize ORM secara profesional.",
        category: "backend",
        price: 200000,
      },
      {
        title: "REST API Design",
        description:
          "Best practice desain REST API yang scalable dan maintainable.",
        category: "backend",
        price: 180000,
      },
      {
        title: "HTML & CSS Fundamental",
        description: "Membangun tampilan website modern dengan HTML dan CSS.",
        category: "frontend",
        price: 120000,
      },
      {
        title: "React.js Pemula",
        description:
          "Belajar React.js dari konsep component hingga state management.",
        category: "frontend",
        price: 300000,
      },
      {
        title: "Authentication & Authorization",
        description: "Implementasi login, JWT, dan role-based access control.",
        category: "security",
        price: 220000,
      },
      {
        title: "Database Design",
        description: "Belajar merancang database yang efisien dan terstruktur.",
        category: "database",
        price: 170000,
      },
      {
        title: "Docker untuk Backend",
        description: "Mengenal Docker untuk deployment aplikasi backend.",
        category: "devops",
        price: 280000,
      },
      {
        title: "Testing API dengan Jest",
        description: "Menulis unit test dan integration test untuk REST API.",
        category: "testing",
        price: 190000,
      },
    ];

    await queryInterface.bulkInsert(
      "products",
      products.map((product) => ({
        ...product,
        created_at: now,
        updated_at: now,
      })),
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("products", null, {});
  },
};

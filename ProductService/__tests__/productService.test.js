const ProductService =
   require("../src/productService");

describe("ProductService", () => {

   let repository;
   let service;

   beforeEach(() => {

      repository = {
         findAll: jest.fn(),
         findById: jest.fn(),
         save: jest.fn()
      };

      service = new ProductService(repository);
   });

   test("getById devuelve producto", async () => {

      repository.findById.mockResolvedValue({
         id: 1,
         name: "Laptop"
      });

      const result =
         await service.getById(1);

      expect(result.name).toBe("Laptop");

      expect(repository.findById)
         .toHaveBeenCalledWith(1);
   });

   test("getById lanza error si no existe", async () => {

      repository.findById.mockResolvedValue(null);

      await expect(
         service.getById(1)
      ).rejects.toThrow(Error);
   });

   test("getByCategory filtra categoría", async () => {

      repository.findAll.mockResolvedValue([
         { name: "Laptop", category: "tech" },
         { name: "Camisa", category: "ropa" }
      ]);

      const result =
         await service.getByCategory("tech");

      expect(result.length).toBe(1);

      expect(result[0].name)
         .toBe("Laptop");
   });

   test("getByCategory devuelve array vacío", async () => {

      repository.findAll.mockResolvedValue([]);

      const result =
         await service.getByCategory("tech");

      expect(result).toEqual([]);
   });

   test("searchByName encuentra productos", async () => {

      repository.findAll.mockResolvedValue([
         { name: "Laptop Gamer" },
         { name: "Mouse" }
      ]);

      const result =
         await service.searchByName("laptop");

      expect(result.length).toBe(1);
   });

   test("searchByName ignora mayúsculas", async () => {

      repository.findAll.mockResolvedValue([
         { name: "Laptop Gamer" }
      ]);

      const result =
         await service.searchByName("LAPTOP");

      expect(result.length).toBe(1);
   });

   test("searchByName con query vacía lanza error", async () => {

      await expect(
         service.searchByName("")
      ).rejects.toThrow(Error);
   });

   test("create guarda producto válido", async () => {

      const product = {
         name: "Laptop",
         price: 1000
      };

      repository.save.mockResolvedValue(product);

      const result =
         await service.create(product);

      expect(result.name).toBe("Laptop");

      expect(repository.save)
         .toHaveBeenCalledTimes(1);
   });

   test("create con precio negativo lanza error", async () => {

      await expect(
         service.create({
            name: "Laptop",
            price: -1
         })
      ).rejects.toThrow(Error);
   });

   test("create sin nombre lanza error", async () => {

      await expect(
         service.create({
            price: 100
         })
      ).rejects.toThrow(Error);
   });

});
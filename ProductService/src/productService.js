class ProductService {

   constructor(productRepository) {
      this.productRepository = productRepository;
   }

   async getById(id) {

      const product =
         await this.productRepository.findById(id);

      if (!product) {
         throw new Error("Producto no encontrado");
      }

      return product;
   }

   async getByCategory(category) {

      const products =
         await this.productRepository.findAll();

      return products.filter(
         p => p.category === category
      );
   }

   async searchByName(query) {

      if (!query) {
         throw new Error("Query requerida");
      }

      const products =
         await this.productRepository.findAll();

      return products.filter(product =>
         product.name
            .toLowerCase()
            .includes(query.toLowerCase())
      );
   }

   async create(productData) {

      if (!productData.name) {
         throw new Error("Nombre requerido");
      }

      if (productData.price == null) {
         throw new Error("Precio requerido");
      }

      if (productData.price <= 0) {
         throw new Error("Precio inválido");
      }

      return await this.productRepository.save(productData);
   }

}

module.exports = ProductService;
import { productService } from "../services/api";

const ropaGenerica = [
  {
    nombre: "Camiseta Básica Blanca",
    descripcion: "Camiseta de algodón 100% blanca, cómoda y versátil",
    precio: 15.99,
    cantidad: 50,
    talla: "M",
    color: "Blanco",
    categoria: "Camisetas",
    sku: "CAMI-BLN-M",
  },
  {
    nombre: "Camiseta Básica Negra",
    descripcion: "Camiseta de algodón 100% negra, cómoda y versátil",
    precio: 15.99,
    cantidad: 45,
    talla: "M",
    color: "Negro",
    categoria: "Camisetas",
    sku: "CAMI-NGR-M",
  },
  {
    nombre: "Pantalón Jeans Azul",
    descripcion: "Pantalón jeans denim clásico, corte regular",
    precio: 49.99,
    cantidad: 30,
    talla: "L",
    color: "Azul",
    categoria: "Pantalones",
    sku: "PANT-JNS-L",
  },
  {
    nombre: "Pantalón Chino Beige",
    descripcion: "Pantalón chino casual, perfecto para oficina",
    precio: 39.99,
    cantidad: 25,
    talla: "M",
    color: "Beige",
    categoria: "Pantalones",
    sku: "PANT-CHN-M",
  },
  {
    nombre: "Vestido Casual Negro",
    descripcion: "Vestido casual de algodón, ideal para cualquier ocasión",
    precio: 59.99,
    cantidad: 15,
    talla: "S",
    color: "Negro",
    categoria: "Vestidos",
    sku: "VEST-CSL-S",
  },
  {
    nombre: "Vestido Floral Multicolor",
    descripcion: "Vestido con estampado floral, perfecto para verano",
    precio: 64.99,
    cantidad: 20,
    talla: "M",
    color: "Multicolor",
    categoria: "Vestidos",
    sku: "VEST-FLR-M",
  },
  {
    nombre: "Cinturón de Cuero Marrón",
    descripcion: "Cinturón de cuero genuino, ajustable",
    precio: 29.99,
    cantidad: 40,
    talla: "M",
    color: "Marrón",
    categoria: "Accesorios",
    sku: "CINT-CER-M",
  },
  {
    nombre: "Bolsa de Hombro Negra",
    descripcion: "Bolsa de cuero sintético, espaciosa y cómoda",
    precio: 44.99,
    cantidad: 18,
    talla: "M",
    color: "Negro",
    categoria: "Accesorios",
    sku: "BOLS-SNT-M",
  },
  {
    nombre: "Zapatos Deportivos Blancos",
    descripcion: "Zapatillas deportivas cómodas, suela de goma",
    precio: 79.99,
    cantidad: 35,
    talla: "M",
    color: "Blanco",
    categoria: "Calzado",
    sku: "ZAPS-DPT-M",
  },
  {
    nombre: "Zapatos Formales Negros",
    descripcion: "Zapatos formales de cuero, perfectos para oficina",
    precio: 99.99,
    cantidad: 22,
    talla: "L",
    color: "Negro",
    categoria: "Calzado",
    sku: "ZAPS-FRM-L",
  },
  {
    nombre: "Sombrero de Lana",
    descripcion: "Sombrero de lana cálido, ideal para invierno",
    precio: 24.99,
    cantidad: 28,
    talla: "M",
    color: "Gris",
    categoria: "Accesorios",
    sku: "SOMB-LNA-M",
  },
  {
    nombre: "Bufanda de Algodón",
    descripcion: "Bufanda suave y cómoda, múltiples usos",
    precio: 19.99,
    cantidad: 35,
    talla: "M",
    color: "Rojo",
    categoria: "Accesorios",
    sku: "BUFA-ALG-M",
  },
];

export const seedProducts = async () => {
  try {
    console.log("🌱 Creando productos de prueba...");

    for (const producto of ropaGenerica) {
      try {
        await productService.createProduct(producto);
        console.log(`✅ Producto creado: ${producto.nombre}`);
      } catch (error) {
        console.error(`❌ Error creando ${producto.nombre}:`, error);
      }
    }

    console.log("✅ Todos los productos han sido creados");
    return true;
  } catch (error) {
    console.error("Error en seedProducts:", error);
    return false;
  }
};

export default ropaGenerica;

import {Producto} from '../model/Producto';
import {NotFoundException} from '../exception/NotFoundException';

export class ProductoService {
  private productos: Producto[] = [];
  private nextId = 1;
//-----------------------------------------------------------------------------------------
  crearProducto(nombre: string, precio: number, stock: number): Producto {
    const nuevoProducto: Producto = {
      idProducto: this.nextId,
      nombre: nombre,
      precio: precio,
      stock: stock
    };

    this.productos.push(nuevoProducto);
    this.nextId++;
    return nuevoProducto;
  }
//-----------------------------------------------------------------------------------------
  obtenerProductos(): Producto[] {
    return this.productos;
  }
//-----------------------------------------------------------------------------------------
  obtenerProductoPorId(idProducto: number): Producto {
    for (const producto of this.productos) {
      if (producto.idProducto === idProducto) {
        return producto;
      }
    }
    throw new NotFoundException(`El producto que metiste, con el id: ${idProducto}, no existe`);
  }
//-----------------------------------------------------------------------------------------
  actualizarProducto(idProducto: number, nombre: string, precio: number, stock: number): Producto {
    let productoEncontrado: Producto | undefined;

    for (const producto of this.productos) {
      if (producto.idProducto === idProducto) {
        productoEncontrado = producto;
      }
    }

    if (!productoEncontrado) {
      throw new NotFoundException(`El producto que metiste, con el id: ${idProducto}, no existe`);
    }

    productoEncontrado.nombre = nombre;
    productoEncontrado.precio = precio;
    productoEncontrado.stock = stock;

    return productoEncontrado;
  }
//-----------------------------------------------------------------------------------------
  eliminarProducto(idProducto: number): void {
    let indice = -1;

    for (let i = 0; i < this.productos.length; i++) {
      if (this.productos[i].idProducto === idProducto) {
        indice = i;
      }
    }
    if (indice === -1) {
      throw new NotFoundException(`El producto que metiste, con el id: ${idProducto}, no existe`);
    }
    this.productos.splice(indice, 1);
  }
}


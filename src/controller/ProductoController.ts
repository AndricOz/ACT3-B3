import promptSync from 'prompt-sync';
import {ProductoService} from '../service/ProductoService';
import {ValidationException} from '../exception/ValidationException';

const prompt = promptSync();

export class ProductoController {
  private productoService: ProductoService;

  constructor(productoService: ProductoService) {
    this.productoService = productoService;
  }
//-----------------------------------------------------------------------------------------
  crear(): void {
    const nombre = prompt('Coloca el nombre del producto: ');
    const precio = Number(prompt('Coloca el precio: '));
    const stock = Number(prompt('Colocal el Stock: '));

    if (!nombre || isNaN(precio) || isNaN(stock)) {
      throw new ValidationException('Tus datos no son validos, revisa bien');
    }

    const producto = this.productoService.crearProducto(nombre, precio, stock);
    console.log('Tu producto ha sido creado:', producto);
  }
//-----------------------------------------------------------------------------------------
  obtenerTodos(): void {
    const productos = this.productoService.obtenerProductos();

    if (productos.length === 0) {
      console.log('No hay productos registrados');
      return;
    }

    console.log(productos);
  }
//-----------------------------------------------------------------------------------------
  obtenerPorId(): void {
    const id = Number(prompt('Coloca el ID del producto: '));
    const producto = this.productoService.obtenerProductoPorId(id);
    console.log(producto);
  }
//-----------------------------------------------------------------------------------------
  actualizar(): void {
    const id = Number(prompt('Coloca el ID del producto que deseas actualizar: '));
    const nombre = prompt('Pon el nuevo nombre: ');
    const precio = Number(prompt('Pon el nuevo precio: '));
    const stock = Number(prompt('Pon el nuevo stock: '));

    if (!nombre || isNaN(precio) || isNaN(stock)) {
      throw new ValidationException('Tus datos no son validos, revisa bien');
    }

    const producto = this.productoService.actualizarProducto(id, nombre, precio, stock);
    console.log('Producto actualizado correctamente:', producto);
  }
//-----------------------------------------------------------------------------------------
  eliminar(): void {
    const id = Number(prompt('Coloca el ID del producto a eliminar: '));
    this.productoService.eliminarProducto(id);
    console.log('El producto ha sido eliminado');
  }
}


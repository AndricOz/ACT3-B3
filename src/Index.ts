import promptSync from 'prompt-sync';
import {ProductoService} from './service/ProductoService';
import {UsuarioService} from './service/UsuarioService';
import {PedidoService} from './service/PedidoService';
import {ProductoController} from './controller/ProductoController';
import {UsuarioController} from './controller/UsuarioController';
import {PedidoController} from './controller/PedidoController';
import {NotFoundException} from './exception/NotFoundException';
import {ValidationException} from './exception/ValidationException';

const prompt = promptSync();

const productoService = new ProductoService();
const usuarioService = new UsuarioService();
const pedidoService = new PedidoService();

const productoController = new ProductoController(productoService);
const usuarioController = new UsuarioController(usuarioService);
const pedidoController = new PedidoController(pedidoService, usuarioService);

function menuPrincipal(): void {
  let salir = false;

  while (!salir) {
    console.log('\n------------MENU--------------');
    console.log('\nBienvenido, porfavor elige una opcion:');
    console.log('\n------------------------------');
    console.log('1. Productos');
    console.log('2. Usuarios');
    console.log('3. Pedidos');
    console.log('4. Salir');

    const opcion = prompt('Elige una opcion: ');

    if (opcion === '1') {
      menuEntidad('PRODUCTOS', productoController);
    } else if (opcion === '2') {
      menuEntidad('USUARIOS', usuarioController);
    } else if (opcion === '3') {
      menuEntidad('PEDIDOS', pedidoController);
    } else if (opcion === '4') {
      salir = true;
      console.log('Bye Bye Usuario, nos vemos otro dia\n');
    } else {
      console.log('Opcion invalida\n');
    }
  }
}

/* NOTA IMPORTANTE PARA FUTURO:
Descubri que como los 3 controllers tienen los mismos metodos 
piedo usar un menu "general" para los 3, y asi no tener que hacer 3 menus distintos,
pero puede haber echo algo parecido en los services y controller, para futuros trabajos,
tomare en cuenta lo tomare en cuenta y asi no lo repito
 */
function menuEntidad(
  titulo: string,
  controller: ProductoController | UsuarioController | PedidoController
): void {
  let volver = false;

  while (!volver) {
    console.log(`\n-------${titulo}-------`);
    console.log('1. Crear');
    console.log('2. Ver todos');
    console.log('3. Buscar por id');
    console.log('4. Actualizar');
    console.log('5. Eliminar');
    console.log('6. Volver al menu principal');

    const opcion = prompt('\nElige una opcion: ');

    try {
      if (opcion === '1') {
        controller.crear();
      } else if (opcion === '2') {
        controller.obtenerTodos();
      } else if (opcion === '3') {
        controller.obtenerPorId();
      } else if (opcion === '4') {
        controller.actualizar();
      } else if (opcion === '5') {
        controller.eliminar();
      } else if (opcion === '6') {
        volver = true;
      } else {
        console.log('\nOpcion invalida');
      }
    } catch (error) {
      manejarError(error);
    }
  }
}

function manejarError(error: unknown): void {
  if (error instanceof NotFoundException) {
    console.log('\nError:', error.message);
  } else if (error instanceof ValidationException) {
    console.log('Error de validacion:', error.message);
  } else {
    console.log('\nOcurrio un error no previsto, lo lamentamos:', error);
  }
}

menuPrincipal();
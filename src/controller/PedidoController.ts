import promptSync from 'prompt-sync';
import {PedidoService} from '../service/PedidoService';
import {UsuarioService} from '../service/UsuarioService';
import {ValidationException} from '../exception/ValidationException';

const prompt = promptSync();

export class PedidoController {
  private pedidoService: PedidoService;
  private usuarioService: UsuarioService;

  constructor(pedidoService: PedidoService, usuarioService: UsuarioService) {
    this.pedidoService = pedidoService;
    this.usuarioService = usuarioService;
  }
//-----------------------------------------------------------------------------------------
  crear(): void {
    const usuarioId = Number(prompt('Ingresa el ID del usuario: '));
    const producto = prompt('Coloca el nombre del producto: ');
    const cantidad = Number(prompt('Ingresa la cantidad: '));
    const fecha = prompt('Coloca la fecha (YYYY-MM-DD): ');

    if (!producto || !fecha || isNaN(usuarioId) || isNaN(cantidad)) {
      throw new ValidationException('Datos no validos, revisa bien');
    }
    
    // Recordatorio: Aqui voy a verificar que el usuario exista antes de crear el pedido
    this.usuarioService.obtenerUsuarioPorId(usuarioId); 

    const pedido = this.pedidoService.crearPedido(usuarioId, producto, cantidad, fecha);
    console.log('Pedido creado exitosamente:', pedido);
  }
//-----------------------------------------------------------------------------------------
  obtenerTodos(): void {
    const pedidos = this.pedidoService.obtenerPedidos();

    if (pedidos.length === 0) {
      console.log('No hay pedidos registrados');
      return;
    }

    console.log(pedidos);
  }
//-----------------------------------------------------------------------------------------
  obtenerPorId(): void {
    const id = Number(prompt('Ingresa el ID del pedido: '));
    const pedido = this.pedidoService.obtenerPedidoPorId(id);
    console.log(pedido);
  }
//-----------------------------------------------------------------------------------------
  actualizar(): void {
    const id = Number(prompt('Ingresa el ID del pedido a actualizar: '));
    const usuarioId = Number(prompt('Ingresa el nuevo ID del usuario: '));
    const producto = prompt('Ingresa el nuevo nombre del producto: ');
    const cantidad = Number(prompt('Ingresa la nueva cantidad: '));
    const fecha = prompt('Ingresa la nueva fecha (YYYY-MM-DD): ');

    if (!producto || !fecha || isNaN(usuarioId) || isNaN(cantidad)) {
      throw new ValidationException('Datos no validos, vuelve a revisar');
    }

    this.usuarioService.obtenerUsuarioPorId(usuarioId);

    const pedido = this.pedidoService.actualizarPedido(id, usuarioId, producto, cantidad, fecha);
    console.log('Pedido actualizado exitosamente:', pedido);
  }
//-----------------------------------------------------------------------------------------
  eliminar(): void {
    const id = Number(prompt('Ingresa el ID del pedido a eliminar: '));
    this.pedidoService.eliminarPedido(id);
    console.log('Pedido eliminado exitosamente');
  }
}


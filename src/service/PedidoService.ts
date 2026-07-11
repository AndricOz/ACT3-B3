import {Pedido} from '../model/Pedido';
import {NotFoundException} from '../exception/NotFoundException';

export class PedidoService {
  private pedidos: Pedido[] = [];
  private siguienteId = 1;
//-----------------------------------------------------------------------------------------
  crearPedido(usuarioId: number, producto: string, cantidad: number, fecha: string): Pedido {
    const nuevoPedido: Pedido = {
      idPedido: this.siguienteId,
      usuarioId: usuarioId,
      producto: producto,
      cantidad: cantidad,
      fecha: fecha
    };

    this.pedidos.push(nuevoPedido);
    this.siguienteId++;

    return nuevoPedido;
  }
//-----------------------------------------------------------------------------------------
  obtenerPedidos(): Pedido[] {
    return this.pedidos;
  }
//-----------------------------------------------------------------------------------------
  obtenerPedidoPorId(idPedido: number): Pedido {
    for (const pedido of this.pedidos) {
      if (pedido.idPedido === idPedido) {
        return pedido;
      }
    }
    throw new NotFoundException(`El pedido que metiste, con el id: ${idPedido}, no existe`);
  }
//-----------------------------------------------------------------------------------------
  actualizarPedido(idPedido: number, usuarioId: number, producto: string, cantidad: number, fecha: string): Pedido {
    let pedidoEncontrado: Pedido | undefined;

    for (const pedido of this.pedidos) {
      if (pedido.idPedido === idPedido) {
        pedidoEncontrado = pedido;
      }
    }

    if (!pedidoEncontrado) {
      throw new NotFoundException(`El pedido que metiste, con el id: ${idPedido}, no existe`);
    }

    pedidoEncontrado.usuarioId = usuarioId;
    pedidoEncontrado.producto = producto;
    pedidoEncontrado.cantidad = cantidad;
    pedidoEncontrado.fecha = fecha;

    return pedidoEncontrado;
  }
//-----------------------------------------------------------------------------------------
  eliminarPedido(idPedido: number): void {
    let indice = -1;

    for (let i = 0; i < this.pedidos.length; i++) {
      if (this.pedidos[i].idPedido === idPedido) {
        indice = i;
      }
    }

    if (indice === -1) {
      throw new NotFoundException(`El pedido que metiste, con el id: ${idPedido}, no existe`);
    }

    this.pedidos.splice(indice, 1);
  }
}


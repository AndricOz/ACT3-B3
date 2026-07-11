import promptSync from 'prompt-sync';
import {UsuarioService} from '../service/UsuarioService';
import {ValidationException} from '../exception/ValidationException';

const prompt = promptSync();

export class UsuarioController {
  private usuarioService: UsuarioService;

  constructor(usuarioService: UsuarioService) {
    this.usuarioService = usuarioService;
  }
//-----------------------------------------------------------------------------------------
  crear(): void {
    const nombre = prompt('Ingresa tu nombre: ');
    const email = prompt('Coloca tu email: ');
    const contrasena = prompt('Coloca tu contraseña: ');

    if (!nombre || !email || !contrasena) {
      throw new ValidationException('Tienes que rellenar todos los campos');
    }

    const usuario = this.usuarioService.crearUsuario(nombre, email, contrasena);
    console.log('Tu usurario ha sido creado:', usuario);
  }
//-----------------------------------------------------------------------------------------
  obtenerTodos(): void {
    const usuarios = this.usuarioService.obtenerUsuarios();

    if (usuarios.length === 0) {
      console.log('No hay usuarios registrados');
      return;
    }

    console.log(usuarios);
  }
//-----------------------------------------------------------------------------------------
  obtenerPorId(): void {
    const id = Number(prompt('Ingresa el ID del usuario: '));
    const usuario = this.usuarioService.obtenerUsuarioPorId(id);
    console.log(usuario);
  }
//-----------------------------------------------------------------------------------------
  actualizar(): void {
    const idUsuario = Number(prompt('Ingresa el ID del usuario a actualizar: '));
    const nombre = prompt('Pon el nuevo nombre: ');
    const email = prompt('Pon el nuevo email: ');
    const contrasena = prompt('Pon la nueva contraseña: ');

    if (!nombre || !email || !contrasena) {
      throw new ValidationException('Todos los campos son obligatorios');
    }

    const usuario = this.usuarioService.actualizarUsuario(idUsuario, nombre, email, contrasena);
    console.log('Usuario actualizado correctamente:', usuario);
  }
//-----------------------------------------------------------------------------------------
  eliminar(): void {
    const id = Number(prompt('Ingresa el ID del usuario a eliminar: '));
    this.usuarioService.eliminarUsuario(id);
    console.log('El usuario ha sido eliminado');
  }
}


import {Usuario} from '../model/Usuario';
import {NotFoundException} from '../exception/NotFoundException';

export class UsuarioService {
  private usuarios: Usuario[] = [];
  private nextId = 1;
//-----------------------------------------------------------------------------------------
  crearUsuario(nombre: string, email: string, contrasena: string): Usuario {
    const nuevoUsuario: Usuario = {
      idUsuario: this.nextId,
      nombre: nombre,
      email: email,
      contrasena: contrasena,
    };

    this.usuarios.push(nuevoUsuario);
    this.nextId++;

    return nuevoUsuario;
  }
//-----------------------------------------------------------------------------------------
  obtenerUsuarios(): Usuario[] {
    return this.usuarios;
  }
//-----------------------------------------------------------------------------------------
  obtenerUsuarioPorId(idUsuario: number): Usuario {
    for (const usuario of this.usuarios) {
      if (usuario.idUsuario === idUsuario) {
        return usuario;
      }
    }
    throw new NotFoundException(`El usuario que metiste, con el id: ${idUsuario}, no existe`);
  }
//-----------------------------------------------------------------------------------------
  actualizarUsuario(idUsuario: number, nombre: string, email: string, contrasena: string): Usuario {
    let usuarioEncontrado: Usuario | undefined;

    for (const usuario of this.usuarios) {
      if (usuario.idUsuario === idUsuario) {
        usuarioEncontrado = usuario;
      }
    }

    if (!usuarioEncontrado) {
      throw new NotFoundException(`El usuario que metiste, con el id: ${idUsuario}, no existe`);
    }

    usuarioEncontrado.nombre = nombre;
    usuarioEncontrado.email = email;
    usuarioEncontrado.contrasena = contrasena;

    return usuarioEncontrado;
  }
//-----------------------------------------------------------------------------------------
  eliminarUsuario(idUsuario: number): void {
    let indice = -1;

    for (let i = 0; i < this.usuarios.length; i++) {
      if (this.usuarios[i].idUsuario === idUsuario) {
        indice = i;
      }
    }

    if (indice === -1) {
      throw new NotFoundException(`El usuario que metiste, con el id: ${idUsuario}, no existe`);
    }

    this.usuarios.splice(indice, 1);
  }
}


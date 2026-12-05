export interface UsuarioAuth {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
}

export interface LoginRespuesta {
  token: string;
  expira: string;
  usuario: UsuarioAuth;
}

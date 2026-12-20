import type { UsuarioModel } from "../../domain/models/UsuarioModel";
import { UsuariosMockRepository } from "../Mocks/UsuarioMockRepository";


export class UsuarioAdapter {

  private repository: UsuariosMockRepository;

  constructor() {
    this.repository = new UsuariosMockRepository();
  }

  async listar(): Promise<UsuarioModel[]> {
  return await this.repository.usuarioList();
}

async usuarioId(id: number): Promise<UsuarioModel | undefined> {
  const usuarios = await this.listar();

  return usuarios.find((item: UsuarioModel) => item.id === id);
}
}
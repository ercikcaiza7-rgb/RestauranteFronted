// Igual que PedidoDto de la API (camelCase)
export interface Pedido {
  id: number;
  mesa: number;
  estado: string;   // Pendiente, Confirmado, EnPreparacion, Listo, Entregado
  total: number;
}

/**
 * Representa a un cliente registrado en el sistema.
 */
export interface Cliente {
  /** Identificador único del cliente. */
  id: number;
  /** Nombre completo del cliente. */
  nombre: string;
  /** Ciudad asociada al cliente. */
  ciudad: string;
  /** Dirección de correo electrónico del cliente. */
  email: string;
}

/**
 * Representa un producto disponible para la venta.
 */
export interface Producto {
  /** Identificador único del producto. */
  id: number;
  /** Nombre comercial del producto. */
  nombre: string;
  /** Categoría a la que pertenece el producto. */
  categoria: string;
  /** Precio unitario del producto. */
  precio: number;
}

/**
 * Representa un pedido realizado por un cliente.
 */
export interface Pedido {
  /** Identificador único del pedido. */
  id: number;
  /** Identificador del cliente que realizó el pedido. */
  clienteId: number;
  /** Identificador del producto solicitado. */
  productoId: number;
  /** Fecha del pedido en formato ISO. */
  fecha: string;
  /** Número de unidades solicitadas. */
  cantidad: number;
  /** Estado actual del proceso del pedido. */
  estado: 'Pendiente' | 'Enviado' | 'Entregado';
  /** Datos completos del cliente, incluidos por json-server mediante expansión. */
  cliente?: Cliente;
  /** Datos completos del producto, incluidos por json-server mediante expansión. */
  producto?: Producto;
}

/**
 * Representa una fila de ventas importada desde el archivo CSV.
 */
export interface VentaCsv {
  /** Fecha de la venta. */
  fecha: string;
  /** Nombre del vendedor asociado a la operación. */
  vendedor: string;
  /** Categoría comercial del producto vendido. */
  categoria: string;
  /** Número de unidades vendidas. */
  unidades: number;
  /** Importe total de la operación. */
  importe: number;
}

/**
 * ZIP mínimo en el navegador, sin dependencias: guarda los archivos sin
 * comprimir (método 0). Sirve para juntar varios archivos chicos en una sola
 * descarga; no soporta ZIP64 (hasta 65.535 archivos y 4 GB).
 */
export interface ArchivoZip {
  nombre: string;
  datos: Uint8Array<ArrayBuffer>;
}

const TABLA_CRC = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(datos: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of datos) c = TABLA_CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function crearZip(archivos: ArchivoZip[], fecha = new Date()): Blob {
  const hora = (fecha.getHours() << 11) | (fecha.getMinutes() << 5) | (fecha.getSeconds() >> 1);
  const dia = ((fecha.getFullYear() - 1980) << 9) | ((fecha.getMonth() + 1) << 5) | fecha.getDate();
  const partes: Uint8Array<ArrayBuffer>[] = [];
  const indice: Uint8Array<ArrayBuffer>[] = [];
  let posicion = 0;

  for (const { nombre, datos } of archivos) {
    const nombreBytes = new Uint8Array(new TextEncoder().encode(nombre));
    // Campos comunes a la cabecera local y al índice central.
    const comun = new Uint8Array(26);
    const v = new DataView(comun.buffer);
    v.setUint16(0, 20, true); // versión necesaria
    v.setUint16(2, 0x0800, true); // nombres en UTF-8
    v.setUint16(4, 0, true); // sin comprimir
    v.setUint16(6, hora, true);
    v.setUint16(8, dia, true);
    v.setUint32(10, crc32(datos), true);
    v.setUint32(14, datos.length, true);
    v.setUint32(18, datos.length, true);
    v.setUint16(22, nombreBytes.length, true);

    const local = new Uint8Array(4);
    new DataView(local.buffer).setUint32(0, 0x04034b50, true);
    partes.push(local, comun, nombreBytes, datos);

    const inicio = new Uint8Array(6);
    const vi = new DataView(inicio.buffer);
    vi.setUint32(0, 0x02014b50, true);
    vi.setUint16(4, 20, true); // versión que lo creó
    const fin = new Uint8Array(14); // comentario, disco y atributos en 0
    new DataView(fin.buffer).setUint32(10, posicion, true);
    indice.push(inicio, comun, fin, nombreBytes);

    posicion += 30 + nombreBytes.length + datos.length;
  }

  const largoIndice = indice.reduce((s, p) => s + p.length, 0);
  const cierre = new Uint8Array(22);
  const vc = new DataView(cierre.buffer);
  vc.setUint32(0, 0x06054b50, true);
  vc.setUint16(8, archivos.length, true);
  vc.setUint16(10, archivos.length, true);
  vc.setUint32(12, largoIndice, true);
  vc.setUint32(16, posicion, true);
  return new Blob([...partes, ...indice, cierre], { type: "application/zip" });
}

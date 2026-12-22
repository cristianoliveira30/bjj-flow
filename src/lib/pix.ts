// Static Pix "copia e cola" (BR Code, EMV QR format from the Banco Central manual): key only, any amount.
const field = (id: string, value: string) => `${id}${String(value.length).padStart(2, '0')}${value}`;

export function crc16(s: string): string {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(s)) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function brCode(key: string, name: string, city: string, txid = '***'): string {
  const ascii = (s: string, max: number) => s.normalize('NFD').replace(/[^\x20-\x7e]/g, '').slice(0, max);
  const body =
    field('00', '01') +
    field('26', field('00', 'BR.GOV.BCB.PIX') + field('01', key)) +
    field('52', '0000') + field('53', '986') + field('58', 'BR') +
    field('59', ascii(name, 25)) + field('60', ascii(city, 15)) +
    field('62', field('05', txid)) +
    '6304';
  return body + crc16(body);
}

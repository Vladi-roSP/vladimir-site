// Public sources checked on 2026-12-25.
const yt = (id: string, t?: number) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`;

export const links = {
  channel: 'https://www.youtube.com/@moyshor8823/videos',
  foxPost: 'https://www.instagram.com/p/DZnWzQOxo0l/',
  taboada: yt('O2l5EMB67ao', 469),
  casarin: yt('mxwQfwv346Q', 3112),
  paper: 'https://doi.org/10.3390/make8080234',
  tejada: 'https://www.linkedin.com/posts/juan-camilo-tejada-orjuela-282686206_artificialintelligence-responsibleai-algorithmicauditing-share-7492691183547133952-Raef/',
  expociencias: yt('OVgEkj7c-Hw'),
  eximics: 'https://eximics.com/',
  francisco: 'https://www.fmarmolejo.com/',
  series: 'https://encuentrosporlademocracia.ibero.mx/galeria/',
};

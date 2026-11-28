const PRODUCTS = [{
  id: 'escova-secadora-britania-bec07',
  name: 'Escova Secadora Britânia 4 em 1 Cerâmica 1300W BES26SR Bivolt',
  category: 'Beleza',
  price: 'R$ 92,90',
  description: 'Escova secadora 4 em 1 para sua rotina de beleza. Confira a oferta e as condições atuais no Mercado Livre.',
  image: 'img/escova-inicial.webp',
  url: 'https://meli.la/1q9gxvf'
},
{ id:'meli-1tQgZeK',name:'Kit Elseve Collagen Lifter Máscara 300g + Óleo 100ml',category:'Beleza',price:'R$ 95,99',description:'Kit de cuidados para os cabelos. Confira a oferta e as condições atuais no Mercado Livre.',url:'https://meli.la/1tQgZeK',image:'img/elseve.webp',status:'published' },
{ id:'meli-32NvgJe',name:'Creme Multirreparador Cicaplast Baume B5 40ml La Roche-Posay',category:'Beleza',price:'R$ 116,52',description:'Creme multirreparador para cuidados da pele. Confira a oferta e as condições atuais no Mercado Livre.',url:'https://meli.la/32NvgJe',image:'img/cicaplast.webp',status:'published' },
{ id:'meli-1dXxrAT',name:'Escova secadora/alisadora Britânia BEC07R Soft rosa-claro 127/220V',category:'Beleza',price:'R$ 149,04',description:'Escova secadora e alisadora para sua rotina de beleza. Confira a oferta e as condições atuais no Mercado Livre.',url:'https://meli.la/1dXxrAT',image:'img/escova.webp',status:'published' },
{ id:'meli-1aAufN1',name:'Philips OneBlade Aparador e Barbeador Elétrico 5 em 1 QP1425/10',category:'Beleza',price:'R$ 128,97',description:'Aparador e barbeador elétrico para cuidados pessoais. Confira a oferta e as condições atuais no Mercado Livre.',url:'https://meli.la/1aAufN1',image:'img/oneblade.webp',status:'published' },
{ id:'meli-2tM51xD',name:'O Boticário Liz Flora Desodorante Colônia 100ml',category:'Beleza',price:'R$ 90,99',description:'Fragrância feminina para momentos especiais. Confira a oferta e as condições atuais no Mercado Livre.',url:'https://meli.la/2tM51xD',image:'img/liz.webp',status:'published' },
{ id:'meli-2TazgaE',name:'Top Puma Original Feminino Alta Sustentação Academia Fitness Preto Lisa G 44-46',category:'Moda',price:'R$ 46,54',description:'Top esportivo feminino de alta sustentação. Confira a oferta e as condições atuais no Mercado Livre.',url:'https://meli.la/2TazgaE',image:'img/top-puma.webp',status:'published' }
];

// Links recebidos para revisão no painel. Não publicar sem confirmar os dados do anúncio.
const DRAFT_PRODUCTS = [
  { id: 'rascunho-link-1tQgZeK', name: 'Kit Elseve Collagen Lifter Máscara 300g + Óleo 100ml', category: 'Beleza', brand: 'Elseve', price: 'R$ 95,99', image: 'img/elseve.webp', description: 'Kit com máscara Collagen Lifter 300g e óleo 100ml.', url: 'https://meli.la/1tQgZeK', status: 'draft', verifiedAt: '2026-11-28' },
  { id: 'rascunho-link-32NvgJe', name: 'Creme Multirreparador Cicaplast Baume B5 40ml La Roche-Posay', category: 'Beleza', brand: 'La Roche-Posay', price: 'R$ 116,52', image: 'img/cicaplast.webp', description: 'Creme multirreparador Cicaplast Baume B5 de 40ml.', url: 'https://meli.la/32NvgJe', status: 'draft', verifiedAt: '2026-11-28' },
  { id: 'rascunho-link-1dXxrAT', name: 'Escova secadora/alisadora Britânia BEC07R Soft rosa-claro 127/220V', category: 'Beleza', brand: 'Britânia', price: 'R$ 149,04', image: 'img/escova.webp', description: 'Escova secadora e alisadora Britânia BEC07R Soft, bivolt.', url: 'https://meli.la/1dXxrAT', status: 'draft', verifiedAt: '2026-11-28' },
  { id: 'rascunho-link-1aAufN1', name: 'Philips OneBlade Aparador e Barbeador Elétrico 5 em 1 QP1425/10', category: 'Beleza', brand: 'Philips', price: 'R$ 128,97', image: 'img/oneblade.webp', description: 'Aparador e barbeador OneBlade, uso seco e molhado, sem fio, bivolt.', url: 'https://meli.la/1aAufN1', status: 'draft', verifiedAt: '2026-11-28' },
  { id: 'rascunho-link-2tM51xD', name: 'O Boticário Liz Flora Desodorante Colônia 100ml', category: 'Beleza', brand: 'O Boticário', price: 'R$ 90,99', image: 'img/liz.webp', description: 'Desodorante colônia Liz Flora de 100ml.', url: 'https://meli.la/2tM51xD', status: 'draft', verifiedAt: '2026-11-28' }
];

// ============================================================
//  FRAN MASSAS — CONTEÚDO DO SITE
//  Edite apenas este arquivo para atualizar textos, produtos,
//  preços, horários e redes sociais. Nada aqui foi inventado:
//  campos vazios (null / []) ficam ocultos ou mostram
//  "Consulte pelo WhatsApp" até serem confirmados.
// ============================================================

export const business = {
  name: 'Fran Massas Padaria e Cafeteria',
  shortName: 'Fran Massas',
  tagline: 'Padaria & Cafeteria',
  city: 'Ji-Paraná',
  state: 'RO',
  street: 'Rua Antônio Ferreira de Freitas',
  // Número do estabelecimento ainda não confirmado — preencha quando souber.
  number: null,
  district: 'Jardim Presidencial',
  zip: '76901-019',
  phoneDisplay: '(69) 99307-2803',
  phoneE164: '+5569993072803',
  whatsapp: '5569993072803',
  rating: { value: '5,0', count: 13 },
  services: ['Entrega'],
}

export const fullAddress = () =>
  `${business.street}${business.number ? `, ${business.number}` : ''} – ${business.district}, ${business.city} – ${business.state}, CEP ${business.zip}`

const mapsQuery = encodeURIComponent(`${business.name}, ${business.street}, ${business.district}, ${business.city} - ${business.state}`)

export const links = {
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  // Troque pelo link direto das avaliações (Google Business → "Compartilhar perfil") quando tiver.
  reviews: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
}

/** Gera o link do WhatsApp com mensagem pronta. */
export const waLink = (message) =>
  `https://wa.me/${business.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const messages = {
  general: 'Olá! Conheci a Fran Massas pelo site e gostaria de consultar o cardápio e fazer um pedido.',
  product: (name, price) => `Olá! Vi o cardápio da Fran Massas pelo site e gostaria de pedir: ${name}${price ? ` (${price})` : ''}.`,
}

// Horários: preencha quando confirmados. Ex.: { days: 'Segunda a sábado', time: '6h às 19h' }
export const hours = []

// Redes sociais: preencha a URL para exibir o ícone no rodapé.
export const socials = {
  instagram: '',
  facebook: '',
}

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Nossos Produtos', href: '#produtos' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Localização', href: '#localizacao' },
]

// ------------------------------------------------------------
//  IMAGENS
//  Fotos em /public/images. Se um arquivo faltar, o site mostra
//  uma ilustração no lugar. illustrative: true exibe o selo
//  "Imagem ilustrativa" (use só para fotos que não são da padaria).
// ------------------------------------------------------------
const img = (file, alt) => ({ src: `/images/${file}.webp`, alt, illustrative: false })

export const images = {
  hero: { ...img('pao-doce-doce-de-leite', 'Pão doce trançado com doce de leite da Fran Massas'), position: 'center 40%' },
  about: img('bisnaguinhas', 'Bisnaguinhas fresquinhas da Fran Massas sobre tábua de madeira'),
  cafe: { ...img('cafe-gelado', 'Café gelado com chantili e Ovomaltine da Fran Massas'), position: 'center 45%' },
  order: img('fatias-hungaras', 'Fatias húngaras com coco da Fran Massas'),
}

// ------------------------------------------------------------
//  CATEGORIAS E PRODUTOS
//  price: null       → mostra "Consulte o preço".
//  price: 'R$ 0,00'  → mostra o valor confirmado.
//  featured: true    → aparece em "Nossos Produtos".
// ------------------------------------------------------------
export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'paes', label: 'Pães' },
  { id: 'recheados', label: 'Pães recheados' },
  { id: 'doces', label: 'Doces' },
  { id: 'salgados', label: 'Salgados' },
  { id: 'bebidas', label: 'Bebidas' },
]

export const products = [
  {
    id: 'cuca-alema',
    name: 'Cuca alemã',
    category: 'doces',
    description: 'Temos várias opções de recheio.',
    price: 'R$ 24,00',
    image: img('cuca-alema', 'Cucas alemãs com farofa crocante'),
    featured: true,
  },
  {
    id: 'pao-doce-doce-de-leite',
    name: 'Pão doce com doce de leite',
    category: 'doces',
    description: 'Massa leve, macia e com um recheio de doce de leite.',
    price: 'R$ 16,00',
    image: img('pao-doce-doce-de-leite', 'Pão doce trançado com doce de leite'),
    featured: true,
  },
  {
    id: 'cafe-gelado',
    name: 'Café gelado',
    category: 'bebidas',
    description: 'Café expresso com leite condensado, chantili e Ovomaltine.',
    price: 'R$ 12,00',
    image: { ...img('cafe-gelado', 'Café gelado com chantili e Ovomaltine'), position: 'center 40%' },
    featured: true,
  },
  {
    id: 'sonhos',
    name: 'Sonhos',
    category: 'doces',
    description: 'Temos várias opções de recheio.',
    price: 'R$ 7,00',
    image: img('sonhos', 'Sonhos recheados polvilhados com açúcar'),
    featured: true,
  },
  {
    id: 'pao-frango-catupiry',
    name: 'Pão frango com Catupiry',
    category: 'recheados',
    description: 'Um pão recheado com um delicioso frango cremoso e Catupiry.',
    price: 'R$ 16,00',
    image: img('pao-frango-catupiry', 'Pão recheado de frango com Catupiry'),
    featured: true,
  },
  {
    id: 'pao-integral',
    name: 'Pão 100% integral',
    category: 'paes',
    description: 'Feito com açúcar mascavo, aveia, linhaça e castanha.',
    price: 'R$ 20,00',
    image: img('pao-integral', 'Pães 100% integrais'),
    featured: true,
  },
  {
    id: 'fatias-hungaras',
    name: 'Fatias húngaras',
    category: 'doces',
    description: 'Massa doce com recheio de coco, molhada com calda e leite condensado.',
    price: 'R$ 15,00',
    image: img('fatias-hungaras', 'Fatias húngaras com coco'),
  },
  {
    id: 'empadinha',
    name: 'Empadinha',
    category: 'salgados',
    description: 'Recheio de frango com Catupiry.',
    price: 'R$ 9,00',
    image: img('empadinha', 'Empadinhas de frango com Catupiry'),
  },
  {
    id: 'pao-pizza',
    name: 'Pão pizza',
    category: 'recheados',
    description: 'Recheio de queijo, calabresa, tomate, Catupiry e orégano.',
    price: 'R$ 16,00',
    image: img('pao-pizza', 'Pão pizza com gergelim e orégano'),
  },
  {
    id: 'pao-de-milho',
    name: 'Pão de milho',
    category: 'paes',
    description: 'Massa saborosa com gostinho de milho.',
    price: 'R$ 13,00',
    image: img('pao-de-milho', 'Pão de milho'),
  },
  {
    id: 'pao-caseiro',
    name: 'Pão caseiro',
    category: 'paes',
    description: 'Massa meio adocicada e super macia.',
    price: 'R$ 12,00',
    image: img('pao-caseiro', 'Pães caseiros'),
  },
  {
    id: 'bisnaguinhas',
    name: 'Bisnaguinhas',
    category: 'paes',
    description: 'Massa amanteigada, super macia e saborosa.',
    price: 'R$ 10,00',
    image: img('bisnaguinhas', 'Bisnaguinhas'),
  },
  {
    id: 'pao-de-queijo',
    name: 'Pão de queijo',
    category: 'salgados',
    description: 'Uma opção deliciosa para acompanhar seu café.',
    price: null,
    image: { src: null, alt: 'Pães de queijo dourados', art: 'paodequeijo', illustrative: true },
    badge: 'Destaque no Google',
  },
  {
    id: 'berliner',
    name: 'Berliner',
    category: 'doces',
    description: 'Uma delícia para quem gosta de uma pausa mais doce.',
    price: null,
    image: { src: null, alt: 'Berliner de confeitaria polvilhado com açúcar', art: 'berliner', illustrative: true },
    badge: 'Destaque no Google',
  },
]

// Depoimentos reais do Google — não adicione depoimentos inventados.
export const reviews = [
  {
    author: 'Thiago Júnior Rodrigues Mendes',
    text: 'Excelente, gostei muito do atendimento e dos produtos. Super aprovado. Estão de parabéns.',
  },
  {
    author: 'Carla Zirr',
    text: 'Atendimento excelente... e os produtos são muito bons, sempre fresquinhos e de qualidade.',
  },
  {
    author: 'Fanistef Souza',
    text: 'Tudo muito saboroso ! E agora com um cantinho acolhedor para você tomar seu café da manhã e lanches da tarde',
  },
]

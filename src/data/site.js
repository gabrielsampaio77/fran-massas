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
  number: '431',
  district: 'Jardim Presidencial',
  zip: '76901-019',
  phoneDisplay: '(69) 99307-2803',
  phoneE164: '+5569993072803',
  whatsapp: '5569993072803',
  rating: { value: '5,0', count: 13 },
  services: ['Entrega'],
  // Entregas feitas por serviço terceirizado; a taxa varia conforme o local.
  delivery: { min: 800, max: 1500, label: 'R$ 8 a R$ 15', note: 'Entrega terceirizada: taxa de R$ 8 a R$ 15, dependendo do local.' },
  slogan: 'Sabor que acolhe, carinho que fica.',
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
}

// Horários: preencha quando confirmados. Ex.: { days: 'Segunda a sábado', time: '6h às 19h' }
export const hours = []

// Redes sociais: preencha a URL para exibir o ícone no rodapé.
export const socials = {
  instagram: 'https://www.instagram.com/franmassas/',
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
//  CARDÁPIO
//  price: valor em CENTAVOS (1000 = R$ 10,00).
//  unit:  'un'    → vendido por unidade
//         'kg'    → vendido por quilo (o cliente escolhe de 0,5 em 0,5 kg)
//         'cento' → salgados de festa: preço do cento, pedido de 25 em 25
//  image: foto em /public/images (opcional)
//  featured: true → aparece em "Nossos Produtos"
// ------------------------------------------------------------
export const units = {
  un: { step: 1, min: 1, suffix: '' },
  kg: { step: 0.5, min: 0.5, suffix: '/kg' },
  cento: { step: 25, min: 25, suffix: ' o cento' },
}

export const categories = [
  { id: 'paes', label: 'Pães' },
  { id: 'recheados', label: 'Pães recheados' },
  { id: 'doces', label: 'Doces' },
  { id: 'bolos', label: 'Bolos', note: 'Bolos vendidos por quilo. Para encomendas, combine a data pelo WhatsApp.' },
  { id: 'salgados', label: 'Salgados' },
  { id: 'pasteis', label: 'Pastéis' },
  { id: 'sanduiches', label: 'Sanduíches' },
  { id: 'tapiocas', label: 'Tapiocas' },
  { id: 'cuscuz', label: 'Cuscuz' },
  { id: 'adicionais', label: 'Adicionais', note: 'Diga nas observações do pedido em qual item vai o adicional.' },
  { id: 'cafeteria', label: 'Cafeteria' },
  { id: 'sucos', label: 'Sucos', note: 'Informe o sabor do suco nas observações do pedido.' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'festa', label: 'Salgados para festa', note: 'Pedido mínimo de 25 unidades por tipo. Valores do cento.' },
]

const P = (id, name, category, price, extra = {}) => ({ id, name, category, price, unit: 'un', ...extra })
const photo = (file, alt) => ({ image: img(file, alt) })
// Imagem de referência (não é foto da própria padaria): exibe "foto ilustrativa".
const refPhoto = (file, alt) => ({ image: { ...img(file, alt), illustrative: true } })

export const products = [
  // Pães
  P('pao-frances', 'Pão francês', 'paes', 1600, { unit: 'kg', ...refPhoto('pao-frances', 'Pães franceses na cesta') }),
  P('pao-caseiro', 'Pão caseiro', 'paes', 1200, { description: 'Massa meio adocicada e super macia.', ...photo('pao-caseiro', 'Pães caseiros') }),
  P('pao-de-milho', 'Pão de milho', 'paes', 1300, { description: 'Massa saborosa com gostinho de milho.', ...photo('pao-de-milho', 'Pão de milho') }),
  P('pao-integral', 'Pão 100% integral', 'paes', 2000, { description: 'Feito com açúcar mascavo, aveia, linhaça e castanha.', featured: true, ...photo('pao-integral', 'Pães 100% integrais') }),
  P('bisnaguinhas', 'Bisnaguinhas', 'paes', 1000, { description: 'Massa amanteigada, super macia e saborosa.', ...photo('bisnaguinhas', 'Bisnaguinhas') }),
  P('torrada', 'Torrada', 'paes', 800, refPhoto('torrada', 'Fatias de torrada')),

  // Pães recheados
  P('pao-de-frango', 'Pão de frango com Catupiry', 'recheados', 1800, { description: 'Um pão recheado com um delicioso frango cremoso e Catupiry.', featured: true, ...photo('pao-frango-catupiry', 'Pão recheado de frango com Catupiry') }),
  P('pao-pizza', 'Pão pizza', 'recheados', 1600, { description: 'Recheio de queijo, calabresa, tomate, Catupiry e orégano.', ...photo('pao-pizza', 'Pão pizza com gergelim e orégano') }),
  P('pao-doce-doce-de-leite', 'Pão doce com doce de leite', 'recheados', 1600, { description: 'Massa leve, macia e com um recheio de doce de leite.', featured: true, ...photo('pao-doce-doce-de-leite', 'Pão doce trançado com doce de leite') }),
  P('pao-doce-leite-condensado', 'Pão doce com leite condensado', 'recheados', 1300, refPhoto('pao-doce-leite-condensado', 'Pães doces com leite condensado e coco')),

  // Doces
  P('cuca-g', 'Cuca alemã grande', 'doces', 2400, { description: 'Temos várias opções de recheio.', featured: true, ...photo('cuca-alema', 'Cucas alemãs com farofa crocante') }),
  P('cuca-m', 'Cuca alemã média', 'doces', 1200, { description: 'Temos várias opções de recheio.', ...photo('cuca-alema', 'Cucas alemãs com farofa crocante') }),
  P('sonho', 'Sonho', 'doces', 700, { description: 'Temos várias opções de recheio.', featured: true, ...photo('sonhos', 'Sonhos recheados polvilhados com açúcar') }),
  P('fatias-hungaras', 'Fatias húngaras', 'doces', 1500, { description: 'Massa doce com recheio de coco, molhada com calda e leite condensado.', ...photo('fatias-hungaras', 'Fatias húngaras com coco') }),
  P('lua-de-mel', 'Lua de mel', 'doces', 600, photo('lua-de-mel-real', 'Lua de mel coberto com coco')),
  P('cueca-virada', 'Cueca virada', 'doces', 1000, photo('cueca-virada-real', 'Cuecas viradas com açúcar e canela')),
  P('rosca-creme', 'Rosca com creme', 'doces', 150, refPhoto('rosca-creme', 'Rosca com creme e coco')),
  P('nozinho', 'Nozinho', 'doces', 4490, { unit: 'kg', ...photo('nozinho-real', 'Nozinhos com cobertura e coco') }),
  P('brigadeiro', 'Brigadeiro', 'doces', 500, refPhoto('brigadeiro', 'Brigadeiros')),
  P('palha-italiana', 'Palha italiana', 'doces', 1000, refPhoto('palha-italiana', 'Pedaços de palha italiana')),
  P('mousse', 'Mousse', 'doces', 1300, refPhoto('mousse', 'Taça de mousse')),

  // Bolos
  P('bolo-confeitado', 'Bolo confeitado', 'bolos', 6000, { unit: 'kg', ...photo('bolo-confeitado', 'Bolo confeitado de creme belga com abacaxi') }),
  P('bolo-aniversario', 'Bolo para aniversário', 'bolos', 8000, { unit: 'kg', ...refPhoto('bolo-aniversario', 'Bolo para aniversário') }),

  // Salgados
  P('esfirra-frango', 'Esfirra de frango', 'salgados', 1000, photo('esfirra-frango', 'Esfirras de frango com gergelim')),
  P('esfirra-carne', 'Esfirra de carne', 'salgados', 1000, photo('esfirra-carne', 'Esfirras de carne')),
  P('esfirra-carne-panela', 'Esfirra de carne de panela', 'salgados', 1200, photo('esfirra-carne', 'Esfirras de carne de panela')),
  P('risole', 'Risole', 'salgados', 800, refPhoto('risole', 'Risole')),
  P('enroladinho-salsicha', 'Enroladinho de salsicha', 'salgados', 800, refPhoto('enroladinho-salsicha', 'Enroladinhos de salsicha empanados')),
  P('mini-pizza', 'Mini pizza', 'salgados', 900, photo('mini-pizza', 'Pizza de calabresa e frango com Catupiry')),
  P('mini-pizza-frango', 'Mini pizza de frango', 'salgados', 1000, photo('mini-pizza', 'Pizza de frango com Catupiry')),
  P('salgado-vulcao', 'Salgado vulcão', 'salgados', 1000, refPhoto('salgado-vulcao', 'Salgados vulcão de carne com queijo')),
  P('empadinha', 'Empadinha', 'salgados', 900, { description: 'Recheio de frango com Catupiry.', ...photo('empadinha', 'Empadinhas de frango com Catupiry') }),
  P('salgado-travesseiro', 'Salgado travesseiro', 'salgados', 1000, refPhoto('salgado-travesseiro', 'Salgado travesseiro empanado')),

  // Pastéis
  P('pastel-carne', 'Pastel de carne', 'pasteis', 1200, refPhoto('pastel-carne', 'Pastel de carne')),
  P('pastel-carne-queijo', 'Pastel de carne com queijo', 'pasteis', 1400, refPhoto('pastel-carne-queijo', 'Pastel de carne com queijo')),
  P('pastel-frango-catupiry', 'Pastel de frango com Catupiry', 'pasteis', 1500, refPhoto('pastel-frango-catupiry', 'Pastel de frango com Catupiry')),
  P('pastel-carne-panela-catupiry', 'Pastel de carne de panela com Catupiry', 'pasteis', 1500, refPhoto('pastel-carne-panela-catupiry', 'Pastel de carne de panela com Catupiry')),

  // Sanduíches
  P('sanduiche-natural', 'Sanduíche natural', 'sanduiches', 1000, refPhoto('sanduiche-natural', 'Sanduíche natural')),
  P('sanduiche-integral', 'Sanduíche integral', 'sanduiches', 1200, refPhoto('sanduiche-integral', 'Sanduíche integral')),
  P('misto-quente', 'Misto quente', 'sanduiches', 800, refPhoto('misto-quente', 'Misto quente')),
  P('misto-quente-ovo', 'Misto quente com ovo', 'sanduiches', 1000, refPhoto('misto-quente-com-ovo', 'Misto quente com ovo')),
  P('pao-com-ovo', 'Pão com ovo', 'sanduiches', 500, refPhoto('pao-com-ovo', 'Pão com ovo')),
  P('pao-com-queijo', 'Pão com queijo', 'sanduiches', 500, refPhoto('pao-com-queijo', 'Pão com queijo')),
  P('pao-de-queijo-recheado', 'Pão de queijo recheado', 'sanduiches', 900, refPhoto('pao-de-queijo-recheado', 'Pão de queijo recheado')),
  P('buraco-quente', 'Buraco quente', 'sanduiches', 1000, refPhoto('buraco-quente', 'Buraco quente')),

  // Tapiocas
  P('tapioca-carne-panela', 'Tapioca de carne de panela', 'tapiocas', 2000, refPhoto('tapioca-carne-panela', 'Tapioca de carne')),
  P('tapioca-carne-moida', 'Tapioca de carne moída', 'tapiocas', 1500, refPhoto('tapioca-carne-moida', 'Tapioca de carne moída')),
  P('tapioca-frango', 'Tapioca de frango', 'tapiocas', 1800, refPhoto('tapioca-frango', 'Tapioca de frango')),
  P('tapioca-doce', 'Tapioca recheada doce', 'tapiocas', 1200, refPhoto('tapioca-doce', 'Tapioca recheada doce')),
  P('tapioca-manteiga-queijo', 'Tapioca manteiga e queijo', 'tapiocas', 1000, refPhoto('tapioca-manteiga-queijo', 'Tapioca manteiga e queijo')),
  P('tapioca-simples', 'Tapioca simples', 'tapiocas', 800, refPhoto('tapioca-simples', 'Tapioca simples')),

  // Cuscuz
  P('cuscuz-carne-panela', 'Cuscuz de carne de panela', 'cuscuz', 2000, photo('cuscuz-carne-panela', 'Cuscuz recheado com carne de panela')),
  P('cuscuz-carne-moida', 'Cuscuz de carne moída', 'cuscuz', 1500, refPhoto('cuscuz-carne-moida', 'Cuscuz de carne moída')),
  P('cuscuz-frango', 'Cuscuz de frango', 'cuscuz', 1800, refPhoto('cuscuz-frango', 'Cuscuz de frango')),
  P('cuscuz-manteiga', 'Cuscuz com manteiga', 'cuscuz', 1000, refPhoto('cuscuz', 'Cuscuz')),

  // Adicionais
  P('adicional-catupiry', 'Adicional de Catupiry', 'adicionais', 300, refPhoto('adicional-catupiry', 'Adicional de Catupiry')),
  P('adicional-queijo', 'Adicional de queijo', 'adicionais', 200, refPhoto('adicional-queijo', 'Adicional de queijo')),
  P('adicional-ovo', 'Adicional de ovo', 'adicionais', 150, refPhoto('adicional-ovo', 'Adicional de ovo')),

  // Cafeteria
  P('cafe', 'Café', 'cafeteria', 300, refPhoto('cafe', 'Café')),
  P('cafe-com-leite', 'Café com leite', 'cafeteria', 500, refPhoto('cafe-com-leite', 'Café com leite')),
  P('leite-toddy', 'Leite com Toddy', 'cafeteria', 500, refPhoto('leite-toddy', 'Leite com Toddy')),
  P('cafe-expresso', 'Café expresso', 'cafeteria', 500, refPhoto('cafe-expresso', 'Café expresso')),
  P('cafe-gelado', 'Café gelado', 'cafeteria', 1000, { description: 'Café expresso com leite condensado, chantili e Ovomaltine.', featured: true, ...photo('cafe-gelado', 'Café gelado com chantili e Ovomaltine') }),
  P('capuccino-tradicional-p', 'Capuccino tradicional P', 'cafeteria', 800, refPhoto('capuccino-tradicional-p', 'Capuccino tradicional P')),
  P('capuccino-tradicional-g', 'Capuccino tradicional G', 'cafeteria', 1200, refPhoto('capuccino-tradicional-g', 'Capuccino tradicional G')),
  P('capuccino-gourmet-p', 'Capuccino gourmet P', 'cafeteria', 1100, refPhoto('capuccino-gourmet-p', 'Capuccino gourmet P')),
  P('capuccino-gourmet-g', 'Capuccino gourmet G', 'cafeteria', 1500, refPhoto('capuccino-gourmet-g', 'Capuccino gourmet G')),
  P('espresso-panna', 'Espresso con panna', 'cafeteria', 800, refPhoto('espresso-panna', 'Espresso con panna')),

  // Sucos
  P('suco-300', 'Suco 300 ml', 'sucos', 1000, refPhoto('suco-300', 'Suco 300 ml')),
  P('suco-500', 'Suco 500 ml', 'sucos', 1500, refPhoto('suco-500', 'Suco 500 ml')),
  P('suco-maracuja-300', 'Suco de maracujá 300 ml', 'sucos', 1200, refPhoto('suco-maracuja-300', 'Suco de maracujá 300 ml')),
  P('suco-maracuja-500', 'Suco de maracujá 500 ml', 'sucos', 2000, refPhoto('suco-maracuja-500', 'Suco de maracujá 500 ml')),
  P('suco-maracuja-1l', 'Suco de maracujá 1 L', 'sucos', 2500, refPhoto('suco-maracuja-1l', 'Suco de maracujá 1 L')),
  P('suco-mini-saia', 'Suco mini saia 300 ml', 'sucos', 1300, refPhoto('suco-mini-saia', 'Suco mini saia 300 ml')),

  // Bebidas
  P('agua-sem-gas', 'Água sem gás', 'bebidas', 300, refPhoto('agua-sem-gas', 'Água sem gás')),
  P('agua-sem-gas-500', 'Água sem gás 498/500 ml', 'bebidas', 350, refPhoto('agua-sem-gas-500', 'Água sem gás 498/500 ml')),
  P('agua-com-gas-350', 'Água com gás 350 ml', 'bebidas', 350, refPhoto('agua-com-gas-350', 'Água com gás 350 ml')),
  P('agua-com-gas-500', 'Água com gás 498/500 ml', 'bebidas', 400, refPhoto('agua-com-gas-500', 'Água com gás 498/500 ml')),
  P('coca-lata', 'Coca-Cola lata', 'bebidas', 600, refPhoto('coca-lata', 'Coca-Cola lata')),
  P('guarana-lata', 'Guaraná lata', 'bebidas', 550, refPhoto('guarana-lata', 'Guaraná lata')),
  P('coca-ks', 'Coca-Cola KS', 'bebidas', 700, refPhoto('coca-ks', 'Coca-Cola KS')),
  P('coca-zero-lata', 'Coca-Cola Zero lata', 'bebidas', 665, refPhoto('coca-zero-lata', 'Coca-Cola Zero lata')),

  // Salgados para festa (preço do cento, mínimo 25 unidades)
  P('festa-mini-esfirras', 'Mini esfirras', 'festa', 14500, { unit: 'cento', description: 'Carne, frango ou calabresa.', ...photo('esfirra-frango', 'Esfirras') }),
  P('festa-mini-pizzas', 'Mini pizzas', 'festa', 14000, { unit: 'cento', description: 'Calabresa ou frango.', ...photo('mini-pizza', 'Pizzas de calabresa e frango') }),
  P('festa-mini-doguinho', 'Mini doguinho', 'festa', 12000, { unit: 'cento', ...refPhoto('festa-mini-doguinho', 'Mini doguinho') }),
  P('festa-mini-empadinha', 'Mini empadinha', 'festa', 24000, { unit: 'cento', description: 'Frango com Catupiry.', ...photo('empadas', 'Empadas de frango com Catupiry') }),
  P('festa-tortas', 'Tortas', 'festa', 20000, { unit: 'cento', description: 'Carne ou frango.', ...photo('tortas', 'Fatia de torta de frango') }),
  P('festa-mini-sanduiche', 'Mini sanduíche natural', 'festa', 21000, { unit: 'cento', description: 'Patê de frango ou peito de peru.', ...refPhoto('festa-mini-sanduiche', 'Mini sanduíche natural') }),
  P('festa-mini-fritos', 'Mini fritos', 'festa', 9000, { unit: 'cento', ...refPhoto('festa-mini-fritos', 'Mini fritos') }),
  P('festa-mini-pasteis', 'Mini pastéis', 'festa', 11000, { unit: 'cento', ...refPhoto('festa-mini-pasteis', 'Mini pastéis') }),
]

// Itens sem foto usam a ilustração desenhada em /public/images/ilustracoes/<id>.webp
for (const p of products) {
  if (!p.image) p.image = { src: `/images/ilustracoes/${p.id}.webp`, alt: `Ilustração: ${p.name}`, illustrative: 'ilustração' }
}

export const formatBRL = (cents) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const priceLabel = (p) => `${formatBRL(p.price)}${units[p.unit].suffix}`
/** Quantidade legível: 2 · 1,5 kg · 50 un. */
export const qtyLabel = (p, q) =>
  p.unit === 'kg' ? `${q.toLocaleString('pt-BR')} kg` : p.unit === 'cento' ? `${q} un.` : `${q}`
/** Subtotal em centavos para a quantidade escolhida. */
export const lineTotal = (p, q) => Math.round(p.price * (p.unit === 'cento' ? q / 100 : q))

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

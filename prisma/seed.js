import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Limpando dados antigos...');
  await prisma.servico.deleteMany();
  await prisma.categoria.deleteMany();

  console.log('Criando categorias clássicas...');
  const catCorte = await prisma.categoria.create({ data: { nome: 'Corte' } });
  const catBarba = await prisma.categoria.create({ data: { nome: 'Barba' } });
  const catCombo = await prisma.categoria.create({ data: { nome: 'Combos' } });
  const catAcabamento = await prisma.categoria.create({ data: { nome: 'Acabamento' } });

  console.log('Criando serviços tradicionais com fotos...');
  await prisma.servico.createMany({
    data: [
      {
        nome: 'Corte Degradê (Fade)',
        descricao: 'Corte na máquina com disfarce limpo nas laterais, tesoura no topo e acabamento na navalha.',
        duracaoMin: 45,
        preco: 45.00,
        categoriaId: catCorte.id,
        imagemUrl: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Corte Social na Tesoura',
        descricao: 'Corte tradicional feito na tesoura com acabamento clássico no pescoço e costeletas.',
        duracaoMin: 45,
        preco: 40.00,
        categoriaId: catCorte.id,
        imagemUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Corte na Máquina (Um Pente)',
        descricao: 'Corte rápido e prático passado na máquina por inteiro com acabamento na navalha.',
        duracaoMin: 30,
        preco: 30.00,
        categoriaId: catCorte.id,
        imagemUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Barba Completa na Navalha',
        descricao: 'Alinhamento e modelagem da barba com toalha quente, espuma tradicional e navalha.',
        duracaoMin: 30,
        preco: 35.00,
        categoriaId: catBarba.id,
        imagemUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Barba Express (Máquina e Contorno)',
        descricao: 'Aparo rápido no comprimento da barba e desenho nas linhas do rosto e pescoço.',
        duracaoMin: 15,
        preco: 25.00,
        categoriaId: catBarba.id,
        imagemUrl: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Combo Corte + Barba',
        descricao: 'Corte de cabelo completo à escolha mais barba feita na navalha com toalha quente.',
        duracaoMin: 60,
        preco: 70.00,
        categoriaId: catCombo.id,
        imagemUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Combo Pai e Filho',
        descricao: 'Dois cortes completos realizados em sequência com desconto especial.',
        duracaoMin: 75,
        preco: 75.00,
        categoriaId: catCombo.id,
        imagemUrl: 'https://images.unsplash.com/photo-1593702295094-aea22597af65?auto=format&fit=crop&w=800&q=80',
      },
      {
        nome: 'Pezinho / Acabamento na Navalha',
        descricao: 'Manutenção rápida do contorno do cabelo, nuca e costeletas entre um corte e outro.',
        duracaoMin: 15,
        preco: 15.00,
        categoriaId: catAcabamento.id,
        imagemUrl: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=800&q=80',
      },
    ],
  });

  console.log('Banco populado com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro ao popular o banco:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
drop database if exists db_geekstore;
create database db_geekstore;
use db_geekstore;

create table if not exists disco (
    id int primary key auto_increment,
    nome varchar(100) not null,
    categoria varchar(50) not null,
    descricao text not null,
    marca varchar(100) not null,
    preco decimal(10,2) not null,
    quantidade int not null,
    imagem_url text not null,
    data_lancamento date,
    condicao varchar(10) not null,
    destaque boolean default false,
    data_cadastro timestamp default current_timestamp
);

insert into disco (
    nome,
    categoria,
    descricao,
    marca,
    preco,
    quantidade,
    imagem_url,
    data_lancamento,
    condicao,
    destaque
) values(
    'definitely maybe',
    'rock/britpop',
    'álbum de estreia da banda britânica oasis, um dos marcos do britpop com clássicos como live forever e Supersonic.',
    'creation records',
    249.90,
    15,
    'https://rollingstone.com.br/wp-content/uploads/legacy/2014/img-1025799-galeria-oasis-definitely-maybe.jpg',
    '1994-08-29',
    'novo',
    true
),
(
    'sgt. pepper''s lonely hearts club band',
    'rock psicodélico',
    'oitavo álbum de estúdio dos the beatles, amplamente considerado o álbum mais influente da história da música.',
    'parlophone',
    299.90,
    10,
    'https://m.media-amazon.com/images/I/71PiaGFcFIL._UF1000,1000_QL80_.jpg',
    '1967-05-26',
    'novo',
    true
),
(
    'wish you were here',
    'rock progressivo',
    'nono álbum de estúdio do pink floyd, uma obra-prima conceitual com destaque para shine on you crazy diamond e a faixa-título.',
    'harvest/emi',
    279.90,
    1,
    'https://m.media-amazon.com/images/I/71m0ofUWYXL.jpg',
    '1975-09-12',
    'usado',
    false
),
(
    'the bends',
    'rock alternativo',
    'segundo álbum de estúdio da banda britânica radiohead, aclamado pela crítica e marcado por faixas como Just, Iron Lung e Fake Plastic Trees.',
    'parlophone',
    259.90,
    9,
    'https://upload.wikimedia.org/wikipedia/pt/b/bf/TheBends.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original',
    '1995-03-13',
    'novo',
    true
),
(
    'use your illusion i',
    'hard rock',
    'terceiro álbum de estúdio do guns n'' roses, marcado por faixas épicas e grandes sucessos como November Rain e Don''t Cry.',
    'geffen records',
    289.90,
    8,
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVtvl5F0Twm6nV6x7DQ4ZH3Y1UcTvGa57C1ARCGE-C6w&s=10',
    '1991-09-17',
    'novo',
    true
);
INSERT INTO products (id,name,category,description,url,status) VALUES
('meli-1tQgZeK','Kit Elseve Collagen Lifter Máscara 300g + Óleo 100ml','Beleza','Kit com máscara Collagen Lifter 300g e óleo 100ml.','https://meli.la/1tQgZeK','published'),
('meli-32NvgJe','Creme Multirreparador Cicaplast Baume B5 40ml La Roche-Posay','Beleza','Creme multirreparador Cicaplast Baume B5 de 40ml.','https://meli.la/32NvgJe','published'),
('meli-1dXxrAT','Escova secadora/alisadora Britânia BEC07R Soft rosa-claro 127/220V','Beleza','Escova secadora e alisadora Britânia BEC07R Soft, bivolt.','https://meli.la/1dXxrAT','published'),
('meli-1aAufN1','Philips OneBlade Aparador e Barbeador Elétrico 5 em 1 QP1425/10','Beleza','Aparador e barbeador OneBlade, uso seco e molhado, sem fio, bivolt.','https://meli.la/1aAufN1','published'),
('meli-2tM51xD','O Boticário Liz Flora Desodorante Colônia 100ml','Beleza','Desodorante colônia Liz Flora de 100ml.','https://meli.la/2tM51xD','published')
ON CONFLICT(id) DO UPDATE SET name=excluded.name,category=excluded.category,description=excluded.description,url=excluded.url,status='published',updated_at=CURRENT_TIMESTAMP;

-- Insert sample brands
INSERT INTO marcas (name, logo_url, description, country, website, active)
VALUES 
  ('Aston Martin', '/aston-martin-logo.jpg', 'Fabricante britânico de carros esportivos de luxo', 'Reino Unido', 'https://www.astonmartin.com', true),
  ('Ferrari', '/prancing-horse-logo.png', 'Fabricante italiano de carros esportivos de alto desempenho', 'Itália', 'https://www.ferrari.com', true),
  ('Lamborghini', '/lamborghini-logo.png', 'Fabricante italiano de supercarros de luxo', 'Itália', 'https://www.lamborghini.com', true),
  ('Porsche', '/porsche-logo.png', 'Fabricante alemão de carros esportivos premium', 'Alemanha', 'https://www.porsche.com', true)
ON CONFLICT (name) DO NOTHING;

-- Insert sample vehicles
INSERT INTO vehicles (
  brand, model, version, year, price, promotional_price, mileage, fuel, transmission,
  color, engine, power, torque, acceleration, top_speed, description, features, images,
  status, is_new, location, whatsapp_number, phone_number
)
VALUES 
  (
    'Aston Martin', 'DB12', 'Volante', 2024, 1850000.00, 1750000.00, 0, 'Gasolina', 'Automático',
    'Verde British Racing', 'V8 4.0 Biturbo', '680 cv', '800 Nm', '3.6s', '325 km/h',
    'O Aston Martin DB12 Volante representa o ápice da engenharia britânica de carros esportivos conversíveis. Com seu motor V8 biturbo de 680 cavalos, oferece uma experiência de condução emocionante combinada com luxo incomparável.',
    ARRAY['Teto conversível elétrico', 'Sistema de som Bang & Olufsen', 'Bancos em couro Bridge of Weir', 'Controle de cruzeiro adaptativo', 'Sistema de navegação premium', 'Câmera 360 graus', 'Faróis LED Matrix', 'Rodas de liga leve 21"'],
    ARRAY['/aston-martin-db12-volante-green-front-view.jpg', '/aston-martin-db12-volante-interior-luxury.jpg', '/aston-martin-db12-volante-side-profile.jpg', '/aston-martin-db12-volante-rear-view.jpg'],
    'disponivel', true, 'São Paulo - SP', '5511999999999', '+5511999999999'
  ),
  (
    'Aston Martin', 'DBX707', 'AMR24 Edition', 2024, 2100000.00, NULL, 0, 'Gasolina', 'Automático',
    'Preto Onyx', 'V8 4.0 Biturbo', '707 cv', '900 Nm', '3.3s', '310 km/h',
    'O DBX707 AMR24 Edition é o SUV mais potente da Aston Martin, inspirado no carro de segurança da Fórmula 1. Combina performance extrema com praticidade e luxo, sendo o SUV perfeito para quem não aceita compromissos.',
    ARRAY['Edição limitada AMR24', 'Suspensão pneumática adaptativa', 'Sistema de escape esportivo', 'Bancos esportivos aquecidos e ventilados', 'Teto panorâmico', 'Sistema de som premium 23 alto-falantes', 'Head-up display', 'Pacote carbono exterior'],
    ARRAY['/aston-martin-dbx707-black-suv-front.jpg', '/aston-martin-dbx707-interior-dashboard.jpg', '/aston-martin-dbx707-side-view-luxury.jpg', '/aston-martin-dbx707-rear-lights.jpg'],
    'disponivel', true, 'Rio de Janeiro - RJ', '5521999999999', '+5521999999999'
  ),
  (
    'Aston Martin', 'Vantage', 'Roadster', 2023, 1450000.00, 1350000.00, 2500, 'Gasolina', 'Automático',
    'Prata Tungsten', 'V8 4.0 Biturbo', '665 cv', '800 Nm', '3.5s', '314 km/h',
    'O Aston Martin Vantage Roadster 2023 é um esportivo puro-sangue que oferece a emoção de dirigir a céu aberto. Com apenas 2.500 km rodados, este exemplar está em estado de zero quilômetro e pronto para proporcionar experiências inesquecíveis.',
    ARRAY['Capota elétrica retrátil', 'Modo de condução Track', 'Diferencial eletrônico', 'Freios carbono-cerâmica', 'Sistema de escape esportivo Akrapovic', 'Bancos esportivos em Alcantara', 'Volante em couro e fibra de carbono', 'Rodas forjadas 20"'],
    ARRAY['/aston-martin-vantage-roadster-silver-convertible.jpg', '/aston-martin-vantage-roadster-cockpit-interior.jpg', '/aston-martin-vantage-roadster-side-open-top.jpg', '/aston-martin-vantage-roadster-rear-angle.jpg'],
    'disponivel', false, 'Brasília - DF', '5561999999999', '+5561999999999'
  )
ON CONFLICT DO NOTHING;

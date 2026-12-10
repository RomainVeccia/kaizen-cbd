-- ============================================================
-- SCHEMA SUPABASE — Kaizen Compagnie CBD
-- À exécuter dans le SQL Editor de Supabase
-- ============================================================

-- 1. PRODUITS
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  slug VARCHAR UNIQUE NOT NULL,
  description TEXT,
  category VARCHAR NOT NULL DEFAULT 'Autres',
  price NUMERIC(10, 2),
  unit VARCHAR NOT NULL DEFAULT 'unité',
  image_url VARCHAR,
  tags TEXT,
  is_published BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. BLOG POSTS
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR NOT NULL,
  slug VARCHAR UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image_url VARCHAR,
  author VARCHAR DEFAULT 'Kaizen CBD',
  category VARCHAR,
  read_time VARCHAR,
  meta_description TEXT,
  is_published BOOLEAN DEFAULT false,
  published_at DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TESTIMONIALS (avis clients)
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  text TEXT NOT NULL,
  rating INT DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  date VARCHAR,
  source VARCHAR DEFAULT 'Google',
  show_on_home BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. FAQ
CREATE TABLE faq_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question VARCHAR NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR DEFAULT 'CBD',
  sort_order INT DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. GALERIE
CREATE TABLE gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR NOT NULL,
  description TEXT,
  image_url VARCHAR NOT NULL,
  alt_text VARCHAR,
  is_published BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PARAMÈTRES SITE
CREATE TABLE site_settings (
  id VARCHAR PRIMARY KEY DEFAULT 'default',
  site_name VARCHAR DEFAULT 'Kaizen Compagnie CBD',
  site_description TEXT,
  email VARCHAR,
  phone VARCHAR,
  address VARCHAR,
  instagram VARCHAR,
  facebook VARCHAR,
  google_maps_url VARCHAR,
  horaires_note VARCHAR,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_settings (id, site_name, site_description, email, phone, address)
VALUES (
  'default',
  'Kaizen Compagnie CBD',
  'Votre boutique CBD à Châtillon (92)',
  'contact@kaizen-cbd.fr',
  '07 83 96 99 11',
  '5 Passage Charlot, 92320 Châtillon'
) ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faq_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Lecture publique (éléments publiés)
CREATE POLICY "Public read products" ON products FOR SELECT USING (is_published = true);
CREATE POLICY "Public read blog" ON blog_posts FOR SELECT USING (is_published = true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (is_published = true);
CREATE POLICY "Public read faq" ON faq_items FOR SELECT USING (is_published = true);
CREATE POLICY "Public read gallery" ON gallery_items FOR SELECT USING (is_published = true);
CREATE POLICY "Public read settings" ON site_settings FOR SELECT USING (true);

-- Admin : accès complet pour les utilisateurs authentifiés
CREATE POLICY "Admin full products" ON products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full blog" ON blog_posts FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full faq" ON faq_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full gallery" ON gallery_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');

-- Seed: 3 productos MVP con sus variantes
-- Impresión clásica (4×6", 5×7", 8×10")
insert into products (slug, nombre, descripcion, tipo) values
  ('impresion-clasica', 'Impresión clásica', 'Tus fotos en papel fotográfico mate o brillante. Calidad de laboratorio, entregada en tu puerta.', 'print'),
  ('polaroid-retro', 'Polaroid retro', 'El formato instantáneo clásico: marco blanco con espacio para escribir tus notas. Papel premium, colores cálidos.', 'polaroid'),
  ('mini-album', 'Mini-álbum de bolsillo', 'Un pequeño libro de fotos hecho a mano. De 20 a 40 páginas para contar toda una historia.', 'album')
on conflict (slug) do nothing;

-- Variantes: Impresión clásica (300 DPI)
-- 4×6" = 1200×1800px | 5×7" = 1500×2100px | 8×10" = 2400×3000px
insert into product_variants (product_id, nombre, precio_centavos, dpi_objetivo, ancho_px, alto_px, dias_entrega_min, dias_entrega_max)
select p.id, v.nombre, v.precio_centavos, 300, v.ancho_px, v.alto_px, 1, 2
from products p
cross join (values
  ('4×6" mate',   500,  1200, 1800),
  ('4×6" brillante', 600, 1200, 1800),
  ('5×7" mate',   900,  1500, 2100),
  ('5×7" brillante', 1000, 1500, 2100),
  ('8×10" mate',  3500, 2400, 3000),
  ('8×10" brillante', 4500, 2400, 3000)
) as v(nombre, precio_centavos, ancho_px, alto_px)
where p.slug = 'impresion-clasica'
on conflict do nothing;

-- Variantes: Polaroid retro
-- 8.5×10.5cm @ 300dpi ≈ 1004×1240px (área foto) ; marco incluido = 1181×1417px aprox
insert into product_variants (product_id, nombre, precio_centavos, dpi_objetivo, ancho_px, alto_px, dias_entrega_min, dias_entrega_max)
select p.id, v.nombre, v.precio_centavos, 300, 1181, 1417, 1, 2
from products p
cross join (values
  ('Pack de 6',  6000),
  ('Pack de 12', 11000),
  ('Pack de 24', 20000)
) as v(nombre, precio_centavos)
where p.slug = 'polaroid-retro'
on conflict do nothing;

-- Variantes: Mini-álbum
-- tamaño aprox 9×12cm (álbum bolsillo) @ 300dpi = 1063×1417px
insert into product_variants (product_id, nombre, precio_centavos, dpi_objetivo, ancho_px, alto_px, dias_entrega_min, dias_entrega_max)
select p.id, v.nombre, v.precio_centavos, 300, 1063, 1417, v.dias_min, v.dias_max
from products p
cross join (values
  ('20 páginas · pasta suave', 18000, 3, 5),
  ('20 páginas · pasta dura',  24000, 3, 5),
  ('40 páginas · pasta suave', 30000, 3, 5),
  ('40 páginas · pasta dura',  45000, 4, 7)
) as v(nombre, precio_centavos, dias_min, dias_max)
where p.slug = 'mini-album'
on conflict do nothing;

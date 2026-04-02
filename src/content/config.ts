import { defineCollection, z } from 'astro:content';

// ──────────────────────────────────────────────────────────────────────────────
// POSTS
// Campos completos: cubre tanto los posts manuales como los generados por Decap.
// Decap escribe: title, subtitle, date (ISO), hero (ruta imagen)
// Manuales añaden: featured, tags, blocks
// ──────────────────────────────────────────────────────────────────────────────
const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title:    z.string(),
    subtitle: z.string().optional().default(''),
    date:     z.coerce.date(),               // Acepta "2026-03-31" y "2026-03-31T00:00:00.000Z"
    category: z.string().optional().default(''),
    format:   z.string().optional().default(''),     // 'Ensayo' | 'Cahier' | 'Dossier' | 'PDF'
    media:    z.string().optional().default(''),     // 'Audio' | 'Video' | 'Text'
    hero:     z.string().optional().default(''),        // Ruta /assets/uploads/nombre.webp — default '' previene error si Decap omite
    featured: z.boolean().optional().default(false),    // Decap no lo escribe → usa false por defecto
    tags:     z.array(z.string()).optional().default([]),
    blocks:   z.array(z.any()).optional().default([]),
  }),
});

// ──────────────────────────────────────────────────────────────────────────────
// SERIES
// Decap escribe: title, subtitle, cover (ruta imagen), parts (número)
// ──────────────────────────────────────────────────────────────────────────────
const series = defineCollection({
  type: 'content',
  schema: z.object({
    title:    z.string(),
    subtitle: z.string().optional().default(''),
    date:     z.coerce.date().optional().default(() => new Date()), 
    cover:    z.string().optional().default(''),        // Acepta URL externa o ruta /assets/uploads/
    parts:    z.coerce.number().optional().default(1),  // z.coerce por si Decap lo escribe como string
  }),
});

export const collections = { posts, series };
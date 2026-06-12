import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const projects = defineCollection({
	// Satu file JSON per proyek di `src/content/projects/`.
	// Nama file menjadi slug URL: vanta-club.json -> /projects/vanta-club
	loader: glob({ base: "./src/content/projects", pattern: "**/*.json" }),
	schema: z.object({
		order: z.number(),
		name: z.string(),
		title: z.string(),
		category: z.string(),
		tech: z.string(),
		listLabel: z.string(),
		client: z.string(),
		year: z.string(),
		role: z.string(),
		stack: z.string(),
		heroImage: z.string(),
		heroAlt: z.string(),
		summary: z.string(),
		body: z.array(z.string()),
		facts: z.array(
			z.object({
				label: z.string(),
				title: z.string(),
				text: z.string(),
				highlight: z.boolean().default(false),
			}),
		),
		gallery: z.array(
			z.object({
				src: z.string(),
				alt: z.string(),
				wide: z.boolean().default(false),
			}),
		),
		results: z.array(
			z.object({
				value: z.string(),
				caption: z.string(),
			}),
		),
		quote: z.object({
			text: z.string(),
			author: z.string(),
		}),
	}),
});

export const collections = { projects };

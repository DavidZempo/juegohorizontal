import { resolveClaimImageSrc } from '@/components/minigames/brisa/ChatBubble';
import charactersData from '@/data/characters.json';
import claimsData from '@/data/brisa/claims.json';
import { ClaimItem } from '@/types/game.types';
import { Character } from '@/types/character.types';

const CHARACTERS = charactersData as Character[];
const CLAIMS = claimsData as ClaimItem[];

/** Todas las imágenes reales usadas por el juego (personajes, reclamaciones de Brisa, ticket de Victoria). */
export function getAllImageUrls(): string[] {
  return [
    ...CHARACTERS.map((c) => c.image),
    ...CLAIMS.map((c) => resolveClaimImageSrc(c.image)),
    '/assets/victoria/Neto-Blanco.png',
  ];
}

/** Descarga las imágenes al caché del navegador para que no se vuelvan a pedir al iniciar cada minijuego. */
export function preloadImages(urls: string[]): void {
  urls.forEach((url) => {
    const img = new Image();
    img.src = url;
  });
}

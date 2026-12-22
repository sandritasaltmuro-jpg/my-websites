// generar-imagen.mjs · Genera una imagen con la API de Gemini (modelos Nano Banana) y la guarda en disco.
//
// Lo usa la bot "Fotografía y vídeo" de Orca. La clave NO va en el código ni en el repositorio:
// se lee de la variable de entorno GEMINI_API_KEY, que Sandra configura en su ordenador.
//
// Uso (desde esta carpeta, tras `npm install`):
//   node generar-imagen.mjs --prompt "texto del prompt" --salida ../../sectores/cafeteria/src/assets/doña/01-hero.png
//   Opciones:
//     --ratio   "4:5" | "16:9" | "1:1" | "3:4" | "9:16" ...   (por defecto 4:5)
//     --tamano  "1K" | "2K" | "4K"                            (por defecto 2K; la K en mayúscula)
//     --modelo  id del modelo                                  (por defecto gemini-3-pro-image, Nano Banana Pro)
//     --ref     ruta a una imagen de referencia (opcional, se puede repetir)
//
// Si la API cambia (nombres de modelo u opciones), consulta https://ai.google.dev/gemini-api/docs/image-generation
// y ajusta este archivo en un pull request.

import { GoogleGenAI } from '@google/genai';
import fs from 'node:fs';
import path from 'node:path';

// Lee los argumentos --clave valor (las claves que se repiten se guardan como lista).
function leerArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) {
    const clave = argv[i].replace(/^--/, '');
    const valor = argv[i + 1];
    if (clave in args) args[clave] = [].concat(args[clave], valor);
    else args[clave] = valor;
  }
  return args;
}

const args = leerArgs(process.argv);
if (!args.prompt || !args.salida) {
  console.error('Faltan --prompt y --salida. Mira el comentario del principio del archivo.');
  process.exit(1);
}
if (!process.env.GEMINI_API_KEY) {
  console.error('No encuentro GEMINI_API_KEY. Sandra tiene que configurarla en su ordenador (ver docs/bots.md).');
  process.exit(1);
}

const modelo = args.modelo || 'gemini-3-pro-image';
const ratio = args.ratio || '4:5';
const tamano = (args.tamano || '2K').toUpperCase();
const refs = args.ref ? [].concat(args.ref) : [];

// Partes del mensaje: primero las imágenes de referencia (si hay) y después el texto.
const partes = refs.map((ruta) => ({
  inlineData: {
    mimeType: ruta.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg',
    data: fs.readFileSync(ruta).toString('base64'),
  },
}));
partes.push({ text: args.prompt });

const ai = new GoogleGenAI({}); // toma GEMINI_API_KEY del entorno

const respuesta = await ai.models.generateContent({
  model: modelo,
  contents: [{ role: 'user', parts: partes }],
  config: {
    responseModalities: ['IMAGE'],
    imageConfig: { aspectRatio: ratio, imageSize: tamano },
  },
});

const imagen = respuesta.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
if (!imagen) {
  console.error('La API no ha devuelto imagen. Respuesta:', JSON.stringify(respuesta, null, 2).slice(0, 2000));
  process.exit(1);
}

fs.mkdirSync(path.dirname(args.salida), { recursive: true });
fs.writeFileSync(args.salida, Buffer.from(imagen.data, 'base64'));
console.log(`Imagen guardada en ${args.salida} (${modelo}, ${ratio}, ${tamano})`);

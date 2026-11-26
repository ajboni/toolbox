import type { LocalizedToolPageCopy } from './types';

export const DRUM_MACHINE_COPY = {
  en: {
    metaTitle: 'Drum Machine · 808 and 909 Style Beat Sequencer',
    metaDescription:
      'Program a beat in seconds with two drum kits, 16 or 32 steps, swing, accents, ratchets and presets. Share the pattern in a link or download it as a WAV. Runs in your browser.',
    crumb: 'Drum Machine',
    heading: 'Drum machine',
    intro:
      'A step sequencer for quick beats. Pick a kit, paint a pattern, press play. Turn on Rec and tap the pads to record in time, or load a preset and start from there.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Each kit is a set of short WAV files, one per voice, decoded once on load and cached in memory. A timer wakes up every 25 milliseconds and schedules the next 120 milliseconds of hits on the Web Audio clock, so the groove stays steady while the page is busy. Closed hats choke open hats, the same way the machines did it.',
          'Swing delays every second sixteenth note. The nudge control moves a single step a little early or late, which is what makes a boom bap pattern breathe. Ratchet repeats a hit two, three or four times inside the same step, handy for trap hats.',
          'The Mixer view gives every lane a level, a pan and two sends to a shared delay and reverb. The delay follows the tempo, and muting a lane also mutes its sends, so a muted instrument never bleeds through the effects.',
        ],
      },
      {
        title: 'Keyboard and touch',
        paragraphs: [
          'The pads are mapped to the usual rows: Q W E R for kick, snare, rim and clap, T for the cowbell, A S D F for the hats and cymbals, Z X C V for the toms and shaker. Hold shift on a pad to add an accent. Arrows move the cursor, Enter toggles the step under it and Space starts or stops the transport.',
          'On a phone or tablet the grid scrolls sideways, with the lane names and the mute and solo buttons pinned to the left. Tap a step to toggle it, or hold it to turn it into an accent. Mouse users can drag to paint a run of steps, click a step number to select a column, or Alt+click a cell to edit it without turning it off.',
        ],
      },
      {
        title: 'Share and export',
        paragraphs: [
          'The whole pattern travels in the address bar: kit, tempo, swing, every hit and its accents, nudges and ratchets. Copy the link to send it, or use Copy pattern to grab the encoded beat and Paste to load a code back. Clear wipes every hit and keeps the kit, tempo and mix. Download WAV renders two bars offline and saves a 44.1 kHz stereo file you can drop into a DAW.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Caja de ritmos · Secuenciador de beats estilo 808 y 909',
    metaDescription:
      'Programá un beat en segundos con dos kits de batería, 16 o 32 pasos, swing, acentos, ratchets y presets. Compartí el patrón en un enlace o descargalo como WAV. Corre en tu navegador.',
    crumb: 'Caja de ritmos',
    heading: 'Caja de ritmos',
    intro:
      'Un secuenciador de pasos para beats rápidos. Elegí un kit, pintá un patrón y dale play. Activá Rec y tocá los pads para grabar a tempo, o cargá un preset y arrancá desde ahí.',
    notice:
      'La app interactiva sigue en inglés por ahora. Las instrucciones de abajo están en español.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Cada kit es un conjunto de archivos WAV cortos, uno por voz, decodificados una vez al cargar y guardados en memoria. Un temporizador despierta cada 25 milisegundos y programa los próximos 120 milisegundos de golpes en el reloj de la Web Audio API, así el groove se mantiene estable aunque la página esté ocupada. Los hats cerrados cortan a los abiertos, como lo hacían las máquinas.',
          'El swing retrasa cada semicorchea par. El control de nudge mueve un paso un poco antes o después, que es lo que hace respirar a un patrón de boom bap. El ratchet repite un golpe dos, tres o cuatro veces dentro del mismo paso, útil para los hats de trap.',
          'La vista Mixer le da a cada lane un nivel, un pan y dos envíos a un delay y una reverb compartidos. El delay sigue el tempo, y silenciar un lane también silencia sus envíos, así un instrumento muteado nunca se filtra por los efectos.',
        ],
      },
      {
        title: 'Teclado y pantalla táctil',
        paragraphs: [
          'Los pads están mapeados a las filas de siempre: Q W E R para bombo, redoblante, rim y clap; T para el cowbell; A S D F para los hats y platos; Z X C V para los toms y el shaker. Mantené Shift en un pad para agregar un acento. Las flechas mueven el cursor, Enter alterna el paso debajo y Espacio inicia o detiene el transporte.',
          'En un teléfono o tablet la grilla se desplaza de costado, con los nombres de lane y los botones de mute y solo fijos a la izquierda. Tocá un paso para alternarlo, o mantenelo para convertirlo en acento. Con mouse podés arrastrar para pintar una serie de pasos, tocar un número de paso para seleccionar una columna, o Alt+clic en una celda para editarla sin apagarla.',
        ],
      },
      {
        title: 'Compartir y exportar',
        paragraphs: [
          'Todo el patrón viaja en la barra de direcciones: kit, tempo, swing, cada golpe y sus acentos, nudges y ratchets. Copiá el enlace para mandarlo, o usá Copy pattern para agarrar el beat codificado y Paste para cargar un código de vuelta. Clear borra todos los golpes y conserva kit, tempo y mezcla. Download WAV renderiza dos compases offline y guarda un archivo estéreo de 44,1 kHz que podés soltar en un DAW.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

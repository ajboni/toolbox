import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface SubnetWidgetCopy {
  inputLabel: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  netmask: string;
  wildcard: string;
  totalAddresses: string;
  usableHosts: string;
  copyLink: string;
  singleHost: string;
  pointToPoint: string;
  usableHostsNote: (count: string) => string;
}

export const SUBNET_COPY = {
  en: {
    metaTitle: 'Subnet Calculator · CIDR, Netmask & Host Range',
    metaDescription:
      'Work out the network address, broadcast, usable host range, netmask and wildcard for any IPv4 CIDR block. Shareable, instant and computed in your browser.',
    crumb: 'Subnet Calculator',
    heading: 'Subnet calculator',
    intro:
      'Type an IPv4 address with a prefix (or a dotted netmask) and get the network, broadcast, usable host range, netmask and wildcard. Everything runs locally and the block is stored in the URL, so you can share it.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'An IPv4 address is a 32-bit number. The prefix length marks the leading bits that identify the network; the remaining bits address hosts inside it. The network address has every host bit set to zero and the broadcast has them all set to one. For prefixes up to /30 the first and last addresses are reserved, so usable hosts are the block size minus two. A /31 pair (RFC 3021) is treated as a point-to-point link where both addresses are usable, and a /32 is a single host.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de subredes · CIDR, máscara y rango de hosts',
    metaDescription:
      'Calculá la dirección de red, el broadcast, el rango de hosts utilizables, la máscara de red y el comodín de cualquier bloque CIDR IPv4. Compartible, al instante y calculado en tu navegador.',
    crumb: 'Calculadora de subredes',
    heading: 'Calculadora de subredes',
    intro:
      'Ingresá una dirección IPv4 con prefijo (o una máscara con puntos) y obtené la red, el broadcast, el rango de hosts utilizables, la máscara y el comodín. Todo corre localmente y el bloque se guarda en la URL, así que podés compartirlo.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Una dirección IPv4 es un número de 32 bits. El largo del prefijo marca los bits iniciales que identifican la red; los bits restantes direccionan los hosts dentro de ella. La dirección de red tiene todos los bits de host en cero y el broadcast los tiene todos en uno. Para prefijos de hasta /30 la primera y la última dirección quedan reservadas, así que los hosts utilizables son el tamaño del bloque menos dos. Un par /31 (RFC 3021) se trata como un enlace punto a punto donde las dos direcciones son utilizables, y un /32 es un único host.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const SUBNET_WIDGET: Record<Locale, SubnetWidgetCopy> = {
  en: {
    inputLabel: 'IPv4 address or CIDR block',
    broadcast: 'Broadcast',
    firstHost: 'First host',
    lastHost: 'Last host',
    netmask: 'Netmask',
    wildcard: 'Wildcard',
    totalAddresses: 'Total addresses',
    usableHosts: 'Usable hosts',
    copyLink: 'Copy link',
    singleHost: 'Single host (/32): one usable address.',
    pointToPoint: 'Point-to-point link (/31): both addresses are usable.',
    usableHostsNote: (count) => `${count} usable hosts in this block.`,
  },
  es: {
    inputLabel: 'Dirección IPv4 o bloque CIDR',
    broadcast: 'Broadcast',
    firstHost: 'Primer host',
    lastHost: 'Último host',
    netmask: 'Máscara de red',
    wildcard: 'Comodín',
    totalAddresses: 'Direcciones totales',
    usableHosts: 'Hosts utilizables',
    copyLink: 'Copiar enlace',
    singleHost: 'Host único (/32): una dirección utilizable.',
    pointToPoint: 'Enlace punto a punto (/31): las dos direcciones son utilizables.',
    usableHostsNote: (count) => `${count} hosts utilizables en este bloque.`,
  },
};

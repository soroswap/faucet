import type { Token } from '../types';

export const XLM_CONTRACT_TESTNET = 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC';

export const nativeTokens: Token[] = [
  {
    name: 'Stellar Lumens',
    contract: XLM_CONTRACT_TESTNET,
    code: 'XLM',
    icon: 'https://assets.coingecko.com/coins/images/100/standard/Stellar_symbol_black_RGB.png',
    decimals: 7,
  },
];

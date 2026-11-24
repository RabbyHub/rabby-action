import { Chain } from '@rabby-wallet/rabby-api/dist/types';

// Tests used to get these logos as SVG imports from @debank/common, which
// svgTransform.js turned into `{}`. Keep that value so snapshots stay the same.
const LOGO_STUB = {} as unknown as string;

const ETH_CHAIN: Chain = {
  id: 1,
  serverId: 'eth',
  name: 'Ethereum',
  hex: '0x1',
  // Older rabby-api releases (like the 0.9.19 devDependency) type this as
  // @debank/common's enum when that package can be resolved.
  enum: 'ETH' as Chain['enum'],
  network: '1',
  nativeTokenSymbol: 'ETH',
  nativeTokenLogo:
    'https://static.debank.com/image/token/logo_url/eth/935ae4e4d1d12d59a99717a24f2540b5.png',
  nativeTokenDecimals: 18,
  nativeTokenAddress: 'eth',
  scanLink: 'https://etherscan.io/tx/_s_',
  eip: {
    '1559': true,
  },
  logo: LOGO_STUB,
  whiteLogo: LOGO_STUB,
};

export const walletProvider = {
  findChain: () => ETH_CHAIN,
  ALIAS_ADDRESS: {
    '0x7559e1bbe06e94aeed8000d5671ed424397d25b5': 'Rabby Gas Top Up',
    '0x1f1f2bf8942861e6194fda1c0a9f13921c0cf117': 'Rabby Gas Top Up',
    '0x76dd65529dc6c073c1e0af2a5ecc78434bdbf7d9': 'Free Gas',
  },
  hasPrivateKeyInWallet: jest.fn().mockReturnValue('Simple Key Pair'),
  hasAddress: jest.fn().mockReturnValue(true),
  getWhitelist: jest.fn().mockReturnValue([]),
  isWhitelistEnabled: jest.fn().mockReturnValue(false),
  getPendingTxsByNonce: jest.fn().mockReturnValue([]),
};

export interface SupportConfig {
  enabled: boolean;
  vn: {
    bankName: string;
    accountNo: string;
    accountName: string;
    transferNote: string;
    qrSrc: string;
  };
  intl: {
    platformName: string;
    url: string;
    binancePayId: string;
  };
}

export const SUPPORT_CONFIG: SupportConfig = {
  enabled: (import.meta.env.VITE_DISABLE_DONATE as string | undefined) !== '1',
  vn: {
    bankName: 'Techcombank',
    accountNo: '5566778110',
    accountName: 'PHẠM MINH TRÍ',
    transferNote: 'Ung ho Meme Fight',
    qrSrc: './vietqr-tcb.svg',
  },
  intl: {
    platformName: 'itch.io (PayPal)',
    url: 'https://mintri2002.itch.io/meme-fight-dojo-of-rizz',
    binancePayId: '212961998',
  },
};

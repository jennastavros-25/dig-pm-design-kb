/** Dig One / Upsiide Design Tokens */

export const colors = {
  content: {
    primary: '#3B3B3B',
    secondary: '#626262',
    tertiary: '#A7A7A7',
    disabled: '#BABABA',
    invert: '#FFFFFF',
    accentStrong: '#008855',
  },
  background: {
    primary: '#FFFFFF',
    tertiaryLight: '#FAFAFA',
    tertiary: '#F4F4F4',
    strong: '#E8E8E8',
    accent: '#28B681',
    accentLight: '#E3F4EC',
    accentStrong: '#008855',
    disabled: '#F5F6F8',
    strongTransparent: 'rgba(59,59,59,0.07)',
  },
  border: {
    primary: '#E8E8E8',
    secondary: '#BABABA',
    disabled: '#F5F6F8',
    brand: '#28B681',
  },
  brand: {
    digLogo: '#FF4610',
    logo: '#26D9A1',
    brandStrong: '#005832',
  },
  interactive: {
    primary: 'rgba(59,59,59,0.07)',
    secondary: 'rgba(59,59,59,0.10)',
    tertiary: 'rgba(59,59,59,0.12)',
  },
  status: {
    draft: { bg: '#F4F4F4', text: '#626262' },
    generating: { bg: '#E3F4EC', text: '#008855' },
    live: { bg: '#E3F4EC', text: '#008855' },
    complete: { bg: '#28B681', text: '#FFFFFF' },
    stopped: { bg: '#FFEAED', text: '#FF3C41' },
  },
  tag: {
    red: { bg: '#FBE3EC', text: '#764040' },
    orange: { bg: '#FFE9CE', text: '#6C3E09' },
    brown: { bg: '#FFF1CB', text: '#684924' },
    green: { bg: '#F2FAD6', text: '#36420A' },
    blue: { bg: '#DEEFF3', text: '#0D4A61' },
    darkBlue: { bg: '#E7F0FF', text: '#113B6D' },
    pink: { bg: '#FFEEFD', text: '#621F68' },
    purple: { bg: '#DEDEFF', text: '#2A2A78' },
    grey: { bg: '#F4F4F4', text: '#3B3B3B' },
  },
} as const;

export const typography = {
  h2: { fontWeight: 600, fontSize: '20px', lineHeight: '30px' },
  h3: { fontWeight: 600, fontSize: '17px', lineHeight: '26px' },
  h4: { fontWeight: 600, fontSize: '14px', lineHeight: '21px' },
  bodyS: { fontWeight: 400, fontSize: '14px', lineHeight: '21px' },
  bodyBoldS: { fontWeight: 600, fontSize: '14px', lineHeight: '21px' },
  buttonS: { fontWeight: 600, fontSize: '14px', lineHeight: '21px' },
  buttonXs: { fontWeight: 600, fontSize: '12px', lineHeight: '18px' },
  caption: { fontWeight: 400, fontSize: '12px', lineHeight: '18px' },
  captionBold: { fontWeight: 600, fontSize: '12px', lineHeight: '18px' },
  tiny: { fontWeight: 400, fontSize: '10px', lineHeight: '15px' },
  tinyBold: { fontWeight: 600, fontSize: '10px', lineHeight: '15px' },
} as const;

export const radius = {
  xxs: '2px',
  xs: '4px',
  s: '8px',
  m: '10px',
  l: '16px',
  circle: '999px',
} as const;

export const shadows = {
  s1: '0 2px 5px rgba(0,0,0,0.10)',
  s2: '0px 5px 12px rgba(0,0,0,0.16)',
} as const;

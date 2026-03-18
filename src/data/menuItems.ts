export type MenuItem = {
  key: string;
  label: string;
  icon: string; // Can be an emoji or icon name
  info?: string;
  screen: string; // Screen name in navigation stack
};

export const MENU_ITEMS: MenuItem[] = [
  {
    key: 'cards',
    label: 'Explore Collections',
    icon: '🛋️',
    info: 'Browse featured items and curated picks.',
    screen: 'Login',
  },
  {
    key: 'login',
    label: 'Sign In',
    icon: '🔐',
    info: 'Go to login screen to access your account.',
    screen: 'Login',
  },
];

export interface NavChild {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

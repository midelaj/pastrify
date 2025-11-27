export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  features: string[];
  shelfLife: string;
  image: string;
  tags: string[];
}

export interface NavItem {
  label: string;
  href: string;
}
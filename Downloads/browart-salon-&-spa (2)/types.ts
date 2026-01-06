
export interface ServiceItem {
  name: string;
  price?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  items: ServiceItem[];
  image: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  category: string;
}

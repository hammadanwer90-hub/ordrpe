export type ApiResponse<T> = {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  errors?: { field?: string; message: string }[];
};

export type Category = {
  _id: string;
  name: string;
  slug: string;
  parentId: string | null;
  level: number;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
  productCountCache?: number;
  image?: string;
  bannerImage?: string;
  description?: string;
};

export type Product = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  images: string[];
  basePrice: number;
  shippingCost?: number;
  estimatedDeliveryDays?: number;
  deliveryTimeline?: string;
  stock: number;
  status: string;
  isActive: boolean;
  sku?: string;
  categoryId?: {
    _id: string;
    name: string;
    slug: string;
  } | null;
  highlights?: string[];
  averageRating?: number;
  totalReviews?: number;
  isPreorderEnabled?: boolean;
};

export type ProductsPayload = {
  products: Product[];
  pagination?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
};

export type InStockMeta = {
  categories: { _id: string; name: string; slug: string; count: number }[];
};

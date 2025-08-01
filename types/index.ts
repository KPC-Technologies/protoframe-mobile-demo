export type Theme = {
  id: string;
  title: string;
  description: string;
  color: string;
  bgColor: string;
};

export type Feature = {
  icon: string;
  bgColor: string;
  iconColor: string;
  title: string;
  subtitle: string;
  description: string;
};

// Store types
export type StoreItem<T = any> = {
  id: string;
  data: T;
  timestamp: number;
  expiresAt?: number;
};

export type StoreConfig = {
  name: string;
  version: number;
  stores: {
    persistent: string;
    temporary: string;
  };
};

export type TempStoreOptions = {
  ttl?: number; // Time to live in milliseconds
};

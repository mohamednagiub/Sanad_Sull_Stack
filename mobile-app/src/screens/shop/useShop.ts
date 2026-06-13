import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchProducts } from '../../store/slices/productSlice';

export const CATEGORIES = ['All', 'Devices', 'Supplies', 'Medications', 'Rehab'];

export function useShop() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items: products, loading } = useAppSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return {
    router,
    products,
    loading,
    searchTerm,
    setSearchTerm,
    activeCategory,
    setActiveCategory,
    filteredProducts,
  };
}

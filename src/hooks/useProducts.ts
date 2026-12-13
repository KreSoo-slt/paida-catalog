import { useQuery } from '@tanstack/react-query';
import { supabase, Product } from '@/lib/supabase';

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('archived', false)
        .order('order', { ascending: true });
      
      if (error) throw error;
      return (data || []) as Product[];
    },
  });
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      if (!slug) return null;
      
      const findProduct = (column: 'slug' | 'id') => supabase
        .from('products')
        .select('*')
        .eq('archived', false)
        .eq(column, slug)
        .maybeSingle();

      const bySlug = await findProduct('slug');
      if (bySlug.error) throw bySlug.error;
      if (bySlug.data) return bySlug.data as Product;

      // Older catalog entries can have an ID but no slug.
      if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(slug)) return null;
      const byId = await findProduct('id');
      if (byId.error) throw byId.error;
      return byId.data as Product | null;
    },
    enabled: !!slug,
  });
}

export function useHeaderSettings() {
  return useQuery({
    queryKey: ['header-settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('header_settings')
        .select('*')
        .limit(1)
        .maybeSingle();
      
      if (error) throw error;
      return data;
    },
  });
}

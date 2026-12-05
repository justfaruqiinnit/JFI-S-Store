import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "./use-session";

export function useWishlist() {
  const user = useSessionUser();
  const qc = useQueryClient();
  const key = ["wishlist", user?.id];
  const query = useQuery({
    queryKey: key,
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("wishlist_items").select("product_slug").order("created_at", { ascending: false });
      if (error) throw error;
      return data.map((r) => r.product_slug);
    },
  });
  const slugs = query.data ?? [];
  const toggle = useMutation({
    mutationFn: async (slug: string) => {
      if (!user) throw new Error("signin");
      if (slugs.includes(slug)) {
        const { error } = await supabase.from("wishlist_items").delete().eq("product_slug", slug);
        if (error) throw error;
        return false;
      }
      const { error } = await supabase.from("wishlist_items").insert({ user_id: user.id, product_slug: slug });
      if (error) throw error;
      return true;
    },
    onSuccess: (added) => {
      toast.success(added ? "Saved to your wishlist" : "Removed from your wishlist");
      void qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (e) => toast.error(e.message === "signin" ? "Sign in to save items to your wishlist" : "Couldn't update your wishlist"),
  });
  return { user, slugs, isLoading: query.isLoading, toggle: (slug: string) => toggle.mutate(slug) };
}

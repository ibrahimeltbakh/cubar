import { create } from "zustand";

export const useFilteredProductsStore = create((set) => ({
    products: [],
    filteredProducts: [],
    lastOpendProducts: [],

    filters: {
        maxPrice: 0,
        minRating: 0,
        brands: [],
        promotions: [],
        payments: [],
        shipments: [],
    },


    draftFilters: {
        maxPrice: 0,
        minRating: null,
        brands: [],
        promotions: [],
        payments: [],
        shipments: [],
    },

    setProducts: (products) =>
        set({
            products,
            filteredProducts: products,
            lastOpendProducts: products,
        }),

    setFilteredProducts: (products) =>
        set({
            filteredProducts: products,
            lastOpendProducts: products,
        }),


    setDraftFilter: (key, value) =>
        set((state) => ({
            draftFilters: { ...state.draftFilters, [key]: value },
        })),


    applyFilters: () =>
        set((state) => {
            const filters = { ...state.draftFilters };
            let result = [...state.filteredProducts];

            if (filters.maxPrice) {
                result = result.filter((p) => p.price <= filters.maxPrice);
            }

            if (filters.minRating) {
                result = result.filter((p) => p.rating >= filters.minRating);
            }

            if (filters.brands.length > 0) {
                result = result.filter((p) => filters.brands.includes(p.brand));
            }

            if (filters.promotions.length > 0) {
                result = result.filter((p) =>
                    filters.promotions.includes(p.promotion)
                );
            }

            return {
                filters,
                filteredProducts: result,
            };
        }),


    resetFilters: () =>
        set((state) => ({
            filters: {
                maxPrice: 0,
                minRating: 0,
                brands: [],
                promotions: [],
                payments: [],
                shipments: [],
            },
            draftFilters: {
                maxPrice: 0,
                minRating: 0,
                brands: [],
                promotions: [],
                payments: [],
                shipments: [],
            },
            filteredProducts: state.lastOpendProducts,
        })),
}));

import { defineStore } from 'pinia'

export const useCategoryStore = defineStore('categoryStore', {
  state: () => ({
    categorys: [
      { name: 'Baju Wanita', categoryId: 'c8ce4ca3-d4ac-456c-822a-9b92042ecc26' },
      { name: 'Celana Wanita', categoryId: '2e63b517-559e-46f3-8c7c-e8689eba5183' },
      { name: 'Baju Pria', categoryId: 'ee10465b-fc42-4ccf-b93f-7f67a579f7e3' },
      { name: 'Celana Pria', categoryId: '1cab7cc0-d358-4b4e-b9d0-2678da5c5806' },
      { name: 'Baju Anak', categoryId: '1d2c5e1a-ae96-49cf-abe9-2663b4fcefa1' },
      { name: 'Celana Anak', categoryId: 'd2a6d222-e682-40cd-b7b2-56bd40f5f046' },
      { name: 'Baju Bayi', categoryId: '86b90b76-3a3f-4b83-b13b-149c619680b9' },
      { name: 'Celana Bayi', categoryId: '18a16075-99a7-4d00-a0a0-3b6df994de9e' }
    ]
  }),
  getters: {
    indexCategory: (state) => (index) => {
      return state.categorys[index].categoryId;
    }
  }
});

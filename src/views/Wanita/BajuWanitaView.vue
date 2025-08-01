<script setup>
import { onMounted, ref } from "vue";
import { useCategoryStore } from "@/stores/counter";
import axios from "axios";
import Swal from "sweetalert2";


let baju_wanita = ref([]);
let new_baju = ref({})
const categoryStore = useCategoryStore() 

let baju_picture = ref(undefined)

const cart = ref(false)
const editPopUp = ref(false);
const addPopUp = ref(false);
const editedProduct = ref({});

const shoppingCart = ref([])

function uploadFile() {
  new_baju.value.picture = baju_picture.value.files
}

async function tambahProduct() {
  try {
    if(new_baju.value.name) {
      if(new_baju.value.price) {
        if(new_baju.value.picture) {
          const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/product`, new_baju.value , {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`,
              'Content-Type': 'multipart/form-data'
            }
          }).then((res) => {
            Swal.fire({
              icon: 'success',
              title: 'Success',
              text: 'Product has been added',
            })
            getProduct()
            addPopUp.value = false;
          })
        } else {
          Swal.fire({
              icon: 'error',
              title: 'Failed',
              text: 'Picture cannot empty!',
            })
        }
      } else {
          Swal.fire({
              icon: 'error',
              title: 'Failed',
              text: 'Price cannot empty!',
            })
        }
    } else {
          Swal.fire({
              icon: 'error',
              title: 'Failed',
              text: 'Name cannot empty!',
            })
        }
  } catch (error) {
    console.log(error);
  }
}

async function getProduct() {
  try {
    const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/product`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      },
    });

    const selectedCategory = categoryStore.indexCategory(0); 
    baju_wanita.value = response.data.data.filter((data) => data.category_id === selectedCategory);
  } catch (error) {
    console.error("Error updating product:", error);
  }
}

async function updateProduct(productId) {
  try {
    let payload = {
      category_id: productId.category_id,
      name: productId.name,
      price: productId.price,
      picture: null
    }
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/product/update/${productId.id}`, payload, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type': 'multipart/form-data'
      },
    }).then((res) => {
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Product has been updated',
      })
      getProduct()
      editPopUp.value = false;
    })
  } catch (error) {
    console.error("Error:", error);
  }
}

async function deleteProduct(productId) {
  try {
    const response = await axios.delete(`${import.meta.env.VITE_BASE_URL}/product/${productId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }).then(() => {
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Product has been deleted',
      })
      getProduct();
    })
  } catch (error) {
    console.error("Error");
  }
}

function addCart(itemId) {
  const item = baju_wanita.value.find(item => item.id === itemId);
  if (item) {
    shoppingCart.value.push({
      id: item.id,
      name: item.name,
      price: item.price,
      picture_url: item.picture_url,
      quantity: 1
    });
    Swal.fire({
      icon: 'success',
      title: 'Success',
      text: `${item.name} has been added to your cart`,
    });
  } else {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Item not found!',
    });
  }
  console.log(shoppingCart.value);
}

function decreaseQuantity(index) {
  if (shoppingCart.value[index].quantity > 1) {
    shoppingCart.value[index].quantity--;
  } else {
    shoppingCart.value.splice(index, 1);
  }
}

function increaseQuantity(index) {
  shoppingCart.value[index].quantity++;
}
onMounted(() => {
  getProduct();
});
</script>

<template>
  <div>
    <div class="bg-white w-full h-screen text-black">
      <div class="text-center flex flex-row items-center">
        <span class="bg-white bg-opacity-50 text-3xl justify-center">Baju Wanita</span>
        <div class="bg-white bg-opacity-50 ml-auto" >
          <button class="bg-blue-500 sticky top-0 px-3 w-32 rounded-md font-bold text-white" @click="addPopUp = true, new_baju.category_id = categoryStore.indexCategory(0)">Add Item</button>
        </div>
      </div>
      <div class="grid grid-cols-5 items-center justify-items-center">
        <div v-for="items in baju_wanita" :key="items.id" class="text-center mt-4">
          <img class="size-40 shadow-lg" :src="items.picture_url" />
          <h1 class="text-xl mt-3">{{ items.name }}</h1>
          <h1 class="text-md">{{ items.price }}</h1>
          <div class="flex flex-col items-center">
            <button class="bg-yellow-500 px-3 mt-1 w-32 rounded-md font-bold text-white" @click="editedProduct = items, editPopUp = true, getProduct()">Edit</button>
            <button class="bg-red-500 px-3 mt-1 w-32 rounded-md font-bold text-white" @click="deleteProduct(items.id)">Delete</button>
            <button class="bg-green-500 px-3 mt-1 w-32 rounded-md font-bold text-white" @click="addCart(items.id)">Add Cart</button>
          </div>
        </div>
      </div>

      <!-- Layout popup edit produk -->

      <div v-show="editPopUp" class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <button class="rounded-full bg-gray-500 absolute top-4 right-4" @click="editPopUp = !editPopUp">
          <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6" />
          </svg>
        </button>
        <form class="w-96 p-6 shadow-lg bg-gray-300 rounded-md" @submit.prevent="updateProduct(editedProduct)">
          <h1 class="text-black text-3xl block text-center font-semibold">Edit Product</h1>
          <hr class="mt-3" />
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Product ID</label>
            <input type="text" v-model="editedProduct.id" class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" disabled />
          </div>
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Category ID</label>
            <input type="text" v-model="editedProduct.category_id" class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" disabled />
          </div>
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Product Name</label>
            <input type="text" v-model="editedProduct.name" class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" placeholder="Enter Product Name" />
          </div>
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Price</label>
            <input type="number" v-model="editedProduct.price" class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" placeholder="Enter Price" />
          </div>
          <div class="mt-5">
            <button class="bg-indigo-500 text-white px-5 py-3 w-full rounded-md font-semibold" type="submit">Submit</button>
          </div>
        </form>
      </div>

      <!-- layout popup add produk -->

      <div v-show="addPopUp" class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <button class="rounded-full bg-gray-500 absolute top-4 right-4" @click="addPopUp = !addPopUp, new_baju = {}">
          <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6" />
          </svg>
        </button>
        <form class="w-96 p-6 shadow-lg bg-gray-300 rounded-md" @submit.prevent="tambahProduct()">
          <h1 class="text-black text-3xl block text-center font-semibold">Add Product</h1>
          <hr class="mt-3" />
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Category ID</label>
            <input type="text" v-model="new_baju.category_id"  class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" disabled />
          </div>
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Product Name</label>
            <input v-model="new_baju.name" type="text" class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" placeholder="Enter Product Name" />
          </div>
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Price</label>
            <input v-model="new_baju.price" type="number" class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" placeholder="Enter Price" />
          </div>
          <div class="mt-3">
            <label class="block text-base mb-2 text-black">Picture</label>
            <input ref="baju_picture" v-on:change="uploadFile" type="file" accept="image/png, image/gif, image/jpeg"  class="bg-white border w-full text-base px-2 py-1 focus:outline-none focus:ring-0 focus:border-gray-700 rounded-md" placeholder="Enter Price" />
          </div>
          <div class="mt-5">
            <button class="bg-indigo-500 text-white px-5 py-3 w-full rounded-md font-semibold" type="submit">Submit</button>
          </div>
        </form>
      </div>

      <!-- Pop up keranjang -->
      <li class="size-5 relatif ">
          <button @click="cart = !cart">
            <svg class="w-6 h-6 text-gray-800 dark:text-gray-500 relative" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312" />
            </svg>
          </button>
          <span class="flex absolute justify-center bg-gray-300 items-center rounded-full px-1 -mt-3 ml-3">0</span>
        </li>
      <div v-show="cart" class="bg-gray-800 w-[480px] text-white fixed right-0 bottom-0 top-0 left-auto grid grid-rows-[70px_1fr_70px]">
        <h1 class="text-2xl m-0 p-5">Shopping Cart</h1>
        <div class="gap-3 mx-3 overflow-auto">
          <div v-for="(item, index) in shoppingCart" :key="item.id" class="gap-3 flex text-center items-center mb-2">
              <img class="size-14 flex-none" :src="item.picture_url" />
              <!-- <img class="size-40 shadow-lg" :src="items.picture_url" /> -->
              <div class="flex-initial w-20">{{ item.name }}</div>
              <div class="flex-initial w-20">Rp.{{ item.price | currency }}</div>
              <div class="space-x-1 flex-none">
                  <span class="inline-block rounded-[50%] w-[25px] h-[25px] bg-gray-500 cursor-pointer" @click="decreaseQuantity(index)">-</span>
                  <span class="inline-block rounded-[50%] w-[25px] h-[25px] bg-gray-500 cursor-pointer">{{ item.quantity }}</span>
                  <span class="inline-block rounded-[50%] w-[25px] h-[25px] bg-gray-500 cursor-pointer" @click="increaseQuantity(index)">+</span>
              </div>
            <div class="flex-initial w-20">Rp.{{ (item.price * item.quantity) | currency }}</div>
          </div>      
        </div>
        <div class="grid grid-cols-[repeat(2,1fr)] text-black font-bold">
          <button class="bg-white border-none" @click="cart = !cart">CLOSE</button>
          <button class="bg-yellow-400 border-none">CHECK OUT</button>
        </div>
      </div>
    </div>
  </div>
</template>

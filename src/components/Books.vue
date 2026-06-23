<script setup>
import { ref } from 'vue';
import { useBooksStore } from '../stores/book';
import { useCartStore} from '../stores/cart';
import { useRouter } from 'vue-router';

const router =useRouter()
const bookstore =useBooksStore()
const books =bookstore.books

//cart
const cartStore = useCartStore()
const Quantity = ref(1)

function buy(book){
    book.Quantity = Quantity.value
    cartStore.updateCart(book)
}

 function view(book){
  bookstore.updateSelectedBook(book)
  router.push('/viewbook')
 }


</script>

<template>
    <v-container max-width="80%">
        <v-row>
            <v-col>
                <div class="text-display medium mb-12 text-center">
                 Browse Books
                </div>
            </v-col>
        </v-row>

        <v-row>
            <v-col v-for="book in books">
                <v-card class="h-100 d-flex flex-column" width="250">
                     <v-img :src="book.Image" height="200px" class="mt-4" ></v-img>
                    <v-card-title>{{ book.name}}</v-card-title>
                    <v-card-subtitle>{{ book.price }}</v-card-subtitle>
                    <v-card-text>{{ book.description }}</v-card-text>
                    <v-card-text>By:{{ book.author }}</v-card-text>
                    <v-card-actions>
                        <v-btn  color="primary" @click ="buy(book)">Add to Cart</v-btn>
                         <v-btn  color="primary" @click ="view(book)">View Book</v-btn>
                        
                    </v-card-actions>


                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
import { ref } from 'vue';
import { useBooksStore } from '../stores/book';
import { useCartStore} from '../stores/cart';
import { useRouter } from 'vue-router';

const router =useRouter()
const bookstore =useBooksStore()
const book =bookstore.selectedBook

//cart
const cartStore = useCartStore()
const Quantity = ref(1)

function buy(book){
    book.Quantity = Quantity.value
    cartStore.updateCart(book)
}

</script>

<template>
   <v-container>
      <v-row>
        <v-col md="2">
            <v-btn icon=" mdi-arrow-left" color="primary" to="/books"  class="ma-8"></v-btn>
        </v-col>
         <v-col md="10">
                <div class="text-display-small mb-8 mt-8 text-center">
                 Browse Books
                </div>
          </v-col>
      </v-row>

     <v-row>
            <v-col md="6">
            <v-card height="300" width="200">
                <v-img class="align-end text-white"  :src="book.Image"  ></v-img>
            </v-card>
            </v-col>
            <v-col md="6">
                <v-card height="530" width="600" color="primary" ml-4>
                    <v-card-item>
                        <v-card-title class="mb-4">{{ book.name }}</v-card-title>
                        <v-chip class="mb-4">{{ book.genre }} </v-chip>
                            <v-row>
                                <v-col md="4">
                                    <v-rating :model-value="book.ratings" :size="24" readonly ></v-rating>
                                </v-col>
                                <v-col md="6">
                                    <v-btn color="lime-lighten-2" variant="outlined" density="compact" readonly > In Stock</v-btn>
                                </v-col>
                            </v-row>
                        <v-card-text style="height: 200px; overflow-y: auto;"> {{ book.long_description }} </v-card-text>
                        <v-card-subtitle>{{ book.price }}</v-card-subtitle>
                        <v-card-text> 
                            <v-row>  
                     
                                <v-col md="4">Quantity</v-col>
                                <v-col md="6">
                                    <v-number-input v-model = "Quantity" control-variant="split" density="compact" :min="1" :max="10" > </v-number-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card-item>
                    <v-card-actions>
                        <v-spacers></v-spacers>
                        <v-card-text>Total 0</v-card-text>
                        <v-btn elevation="4" variant="elevated" @click = buy(book)> Add to Cart </v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>


    </v-container>
</template>
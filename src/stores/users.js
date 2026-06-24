import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useusersStore = defineStore('users',  {
   state: () => {
    const users=  {

        0:{
            id:1,
            firstname : "jane",
            lastname :" Doe",
            email:"jane@example.com",
            phone :"0712345678",
            location:"Nakuru",
            address: "123 Mainstreet",
        },
        1:{
            id:2,
            firstname : "John",
            lastname :" Doe",
            email:"john@example.com",
            phone :"0787654321",
            location:"Meru",
            address: "125 Parallel",
        },
        2:{
            id:3,
            firstname : "James",
            lastname :" Doe",
            email:"james@example.com",
            phone :"057949680",
            location:"Laikipia",
            address: "123 Mainstreet",
        },
        3:{
            id:4,
            firstname : "june",
            lastname :" Doe",
            email:"june@example.com",
            phone :"070856385",
            location:"Nairobi",
            address: "1873 Maziwa",
        },
        4:{
            id:5,
            firstname : "janet",
            lastname :" Doe",
            email:"janet@example.com",
            phone :"0712876678",
            location:"Marsabit",
            address: "987 Oloi toktok",
        },
        5:{
            id:6,
            firstname : "janise",
            lastname :" Doe",
            email:"janise@example.com",
            phone :"0712945678",
            location:"Naivasha",
            address: "2395 Longonot Road",
        }
    }
        

        return{
            users
        }
   },
   actions:{
      
   },
   persist: true,
})
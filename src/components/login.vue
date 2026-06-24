<script setup> 
import { ref } from 'vue'
import{useAuth} from '../services/Auth'
import { useRouter } from "vue-router"

const router = useRouter()
const{ checkCredentials} =useAuth()



const rules = {
    required: value => !!value || 'Required.', // if statement
    min: v => v.length >= 8 || 'Min 8 characters', // if statement
    passwordMatch: () => password == confirmPassword || 'Passwords must match' // function
  }  

  // data models
  const email = ref (null)
  const password = ref(null) //model
  const showPassword =ref(false)
  

  function login()
  {
        const data = {            
             email: email.value,
             password: password.value,            
        }
       
         checkCredentials(data)
        router.push('/'). then(() => {
            router.go(0)
        });
  }
</script>
<template>
      <v-container align-="center" class="mt-16" mr-70>
        <v-row>
            <v-col>
                <v-card max-width="80%" class="bg-secondary">
                    <v-img src="Readora logo.png" height="100" width="100" class="mt-4 ml-2 " ></v-img>
                    <v-card-title class="mr-7">Login</v-card-title>
                    <v-divider class="mb-3"></v-divider>
                    <v-from class="mt-12 mb-6 mr-6"> 

                       <v-row>
                          <v-col md="3">
                            <div class="ma-5"> Email </div>
                          </v-col>
                          <v-col md="3">
                            <v-text-field placeholder="someone@example.com" v-model="email"></v-text-field>
                          </v-col>
                       </v-row> 
  

                       <v-row>
                          <v-col md="3">
                            <div class="ma-5"> Password </div>
                          </v-col>
                          <v-col md="3">
                            <v-text-field 
                                v-model="password"
                                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="[rules.required, rules.min]"
                                :type="showPassword ? 'text' : 'password'"
                                variant="outlined"
                                @click:append="showPassword = !showPassword"
                            ></v-text-field>
                          </v-col>
    
                            
                          
                       </v-row>  

                       <v-row>
                          <v-col md="6">
                           <v-btn @click="login()" block > LOGIN </v-btn> <br>
                          </v-col>
                          <v-col md="6">
                            <div> 
                                New user?
                                <router-link to="/signup">signup</router-link>
                            </div>
                          </v-col>
                        </v-row>

                    </v-from>
                </v-card>
            </v-col>
        </v-row>
      </v-container>

    </template>
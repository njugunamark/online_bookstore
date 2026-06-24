<script setup> 
import { ref } from 'vue'
import{useAuth} from '../services/Auth'
import { useRouter } from "vue-router";

const router = useRouter()
const{ signup} =useAuth()

const showPassword = ref(false)
const password = ref(null) 

const confirmPassword= ref(null)
const showConfirm = ref(false)
const rules = {
    required: value => !!value || 'Required.', // if statement
    min: v => v.length >= 8 || 'Min 8 characters', // if statement
    passwordMatch: () => password == confirmPassword || 'Passwords must match' // function
  }  

  // data models
  const firstname = ref (null)
  const lastname = ref (null)
  const email = ref (null)
  const phonenumber = ref (null)
  const Location = ref (null)
  const address = ref (null)

  function register()
  {
        const data = {
             firstname: firstname.value,
             lastname: lastname.value,
             email: email.value,
             phonenumber: phonenumber.value,
             location: location.value,
             address: address.value,
             password: password.value,
             role:2,
              
        }
       
         signup(data)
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
                    <v-card-title class="mr-7">sign up</v-card-title>
                    <v-divider></v-divider>
                    <v-from class="mt-12 mb-6 mr-6">
                       <v-row>
                          <v-col md="2" >
                            <div class="ma-5 "  > First Name </div>
                          </v-col>
                          <v-col md="3" >
                            <v-text-field placeholder="Firstname" v-model="firstname"></v-text-field>
                          </v-col>
                          <v-col md="2">
                            <div class="ma-5"> Last Name </div>
                          </v-col>
                          <v-col md="3">
                            <v-text-field placeholder="Lastname" v-model="lastname"></v-text-field>
                          </v-col>
                       </v-row> 

                       <v-row>
                          <v-col md="2">
                            <div class="ma-5"> Email </div>
                          </v-col>
                          <v-col md="3">
                            <v-text-field placeholder="someone@example.com" v-model="email"></v-text-field>
                          </v-col>
                          <v-col md="2">
                            <div class="ma-5">  Phone Number </div>
                          </v-col>
                          <v-col md="3">
                            <v-text-field type="number" placeholder="+254 755882196" v-model="phonenumber"></v-text-field>
                          </v-col>
                       </v-row> 

                       <v-row>
                          <v-col md="2">
                            <div class="ma-5"> Location </div>
                          </v-col>
                          <v-col md="3">
                            <v-select :items="['Westlands', 'Kilimani', 'Eastligh', 'Muthaiga']" v-model="location"></v-select>
                          </v-col>
                          <v-col md="2">
                            <div class="ma-5"> Adress </div>
                          </v-col>
                          <v-col md="3">
                            <v-text-field  v-model="address"></v-text-field>
                          </v-col>
                       </v-row>   

                       <v-row>
                          <v-col md="2">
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
                          <v-col md="2">
                            <div class="ma-5"> Confirm Password </div>
                          </v-col>
                          <v-col md="3">
                            	<v-text-field
                                v-model="confirmPassword"
                                :append-icon="showConfirm ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="[rules.required, rules.min, rules.passwordMatch,]"
                                :type="showConfirm ? 'text' : 'password'"
                                variant="outlined"
                                @click:append="showConfirm = !showConfirm">
                            </v-text-field>
                          </v-col>
                       </v-row>  

                       <v-row>
                          <v-col md="6">
                           <v-btn @click="register()" block > Sign Up </v-btn> <br>
                          </v-col>
                          <v-col md="6">
                            <div> 
                                Already have an account?
                                <router-link to="/login">login</router-link>
                            </div>
                          </v-col>
                        </v-row>

                    </v-from>
                </v-card>
            </v-col>
        </v-row>
      </v-container>

    </template>
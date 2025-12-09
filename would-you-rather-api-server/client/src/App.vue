<script setup>
// Connects App.vue to BodyMassIndexForm.vue
import WouldYouRather from './components/WouldYouRather.vue'

import wyrService from './services/wyrService.js'

// imports reactive data functionality
import { ref, onMounted } from 'vue'

// Defines variables that will be bound to props sent to WouldYouRather.vue
const wyrQuestion = ref('')
const wyrAnswer1 = ref('')
const wyrAnswer2 = ref('')

// this will store the user's answer once they made a choice
const userSelection = ref('')

onMounted( () => {
    wyrService.getRandomWYR().then(( wyrData ) => {
        wyrQuestion.value = wyrData.question
        wyrAnswer1.value = wyrData.answer1
        wyrAnswer2.value = wyrData.answer2
    })
})

// a function called when WouldYouRather.vue emits answer-selected. changes the value of userSelection to a string containing userChoice. userChoice is the contents of WouldYouRather.vue's emit
function updateUserSelection(userChoice) {
    console.log(userSelection)
    userSelection.value = `Thanks! You chose ${userChoice}`
}

</script>

<template>

<div id="app-component">
 
    <h1>Hello! Would you Rather...</h1>
    <!-- Binds WouldYouRather.vue's props to variables defined above. Uses v-on to call updatedUserSelection when WouldYouRather.vue emits answer-selected -->
    <WouldYouRather 
    v-bind:question="wyrQuestion" 
    v-bind:answer1="wyrAnswer1" 
    v-bind:answer2="wyrAnswer2"
    v-on:answer-selected="updateUserSelection">
    </WouldYouRather>

    <!-- Vue template the contains the contents of userSelection -->
    <p>{{ userSelection }}</p>

</div>

</template>

<!-- scoped styles that apply to App.vue, as well as WouldYouRather.vue since it's a child component -->
<style scoped>


#app-component {
    /* font-size: 3em; */
    background-color: aqua;
    padding: 40px;
}

p {
    font-family: 'Courier New', Courier, monospace;
}


</style>

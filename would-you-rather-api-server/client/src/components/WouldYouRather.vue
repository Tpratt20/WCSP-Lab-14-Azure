<script setup>
// imports reactive data functionality
import { ref, watch } from 'vue'

// call the defineProps function, which creates props that are placeholders for data sent from the parent component to this child component
defineProps({
  question: String,
  answer1: String,
  answer2: String
})

// calls defineEmits with an emit name as an argument, then stores this in a variable
const emit = defineEmits([
  'answer-selected'
])


const choice = ref(null)


// The watch function watches the choice variable which is linked to input by v-model. When choice changes this function emits the value of choice to App.vue
watch(choice, () => {
  emit('answer-selected', choice.value)
})


</script>

<template>

<div id="wyr">
  

    <h2>Make your choice!</h2>

    <p>{{ question }}</p>

    <div>
      <!-- these inputs have a value bound to props listed above in the defineProps function. They use vue templates to automatically display the questions sent by App.vue -->
      <input v-model="choice" v-bind:value="answer1" type="radio" id="answer-1">
      <label for="answer-1">{{ answer1 }}</label>

      <input v-model="choice" v-bind:value="answer2" type="radio" id="answer-2">
      <label for="answer-2">{{ answer2 }}</label>
    </div>
</div>


</template>

<!-- Scoped styles that apply only to this component and it's children -->
<style scoped>

#wyr {
  background-color: hotpink;
}

p {
  font-family: fantasy;
}

</style>

<script setup>
import { computed } from 'vue';

const props = defineProps({

    title: {
        type: String,
        required: true
    },
    color: {
        type: String,
        default: 'black'
    }
})

const bgColor = computed(() => {
    return props.color;
})


</script>

<template>
    <header :style="{ backgroundColor: bgColor }">
        <h1>{{ props.title }}</h1>
    </header>

</template>
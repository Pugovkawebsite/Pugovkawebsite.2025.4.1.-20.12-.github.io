<template>
<div class="list__wrapper">
    <post-block v-for="post in posts" :post="post"></post-block>
</div>
</template>

<script>
import PostBlock from '../components/UI/PostBlock.vue';
import getPosts from '../hooks/getPosts.js';

export default {
    components: {
        PostBlock
    },
setup(props) {
    const {posts} = getPosts();
    return {
        posts
    }
}
}
</script>
<style>
.list__wrapper {
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;

}
</style>
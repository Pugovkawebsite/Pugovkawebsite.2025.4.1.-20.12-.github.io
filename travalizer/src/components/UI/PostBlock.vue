<template>
<div class="post__wrapper">
    <div class="post__title">{{post.title}}</div>
    <div class="post__description">{{post.body}}</div>
</div>
</template>

<script>
export default {
  props: {
    post: {
      type: Object,
      required: true,
    }
  }
}
</script>
<style>
.post__wrapper {
    display: block;
    width: 90vw;
    min-height: 135px;
    border: 1px solid #b8d6bf;
    margin-top: 15px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.post__title {
    font-weight: 600;
    font-size: 20px;
    line-height: 150%;
    color: #355b3e;
    
}
.post__description {
    font-weight: 400;
    font-size: 16px;
    line-height: 115%;
    color: #58745e;
    display: block;
}
@media (max-width: 767px) {
.post__title {
    font-size: 18px;
}
}
@media (max-width: 575px) {
.post__description {
    font-size: 14px;
    line-height: 125%;
}
.post__title {
    font-size: 16px;
    line-height: 120%;
}
}
@media (max-width: 459px) {
.post__wrapper {
    min-height: 145px;
}
.post__description {
    line-height: 115%;
}
}
</style>
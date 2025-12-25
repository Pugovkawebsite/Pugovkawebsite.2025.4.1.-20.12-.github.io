import axios from "axios";
import {ref, onMounted} from 'vue';
import supabase from "../Supabase";

export default function getPosts() {
    const posts = ref([]);
    const title = ref('');
    const body = ref('');
    const fetching = async () => {
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                params: {
                    _limit: 15
                },
                
            });
            console.log(response);
            posts.value = response.data;
            console.log(posts);
            console.log(supabase);

        } catch(e) {
            alert('Не получен ответ от сервера')
        }
    }


onMounted(fetching)
    return {
        posts
    }

}


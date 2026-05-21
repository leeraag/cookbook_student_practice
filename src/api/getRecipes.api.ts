import axios from "axios";

export const getRecipes = () =>
    axios.get('https://dummyjson.com/recipes')
    .then(function (response) {
        return response.data.recipes
    }).catch(function (error) {
        console.log(error);
    });
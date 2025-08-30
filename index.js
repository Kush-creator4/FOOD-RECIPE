let btn = document.querySelector(".search");
let box = document.querySelector(".searchbox");
let recipecontainer = document.querySelector(".recipecontainer");
let content = document.querySelector(".recipecontent");
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    try {
        recipecontainer.innerHTML="<h4></strong>Fetching Recipes.. </strong></h4>";
        let URL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${box.value}`;
        let res = await fetch(URL);
        let data = await res.json();
        console.log(data);
        recipecontainer.innerHTML = "";
        data.meals.forEach(meal => {
            let result = document.createElement("div");
            result.innerHTML = `.<img src="${meal.strMealThumb}" > <br> <h2><strong>${meal.strMeal}</strong></h2><h4><strong>${meal.strArea} </strong> Dish</h4><h5> Belongs to <b> ${meal.strCategory} </b> Category</h5> <br>`;
            let view = document.createElement("button");
            view.setAttribute("class", "view");
            view.innerText = "View recipe";
            result.style.width = "300px";/* when using style property in js always use quoatation marks*/
            result.appendChild(view);/* imp step*/
            result.classList.add("whole");
            recipecontainer.appendChild(result);
            view.addEventListener("click", (evt1) => {
                evt1.preventDefault();
                openrecipe(meal);
            })
        });
        if (!box.value) {
            recipecontainer.innerHTML = "<h4><strong>Please Enter the meal in the searchbox </strong></h4>";
            return;
        }
    }
    catch(error){
        recipecontainer.innerHTML="<h3><strong>Error in Fetching Recipes...</strong></h3>";
    }
    })
/*console.log(data.meals[0].strMeal);*//* disadvantage bcoz it takes only first string , for eg typing cake it only takes the first answer not all the answers , so beneficial to use forEach to get all the outputs*/

let openrecipe = (meal) => {
    content.innerHTML = `
    <button type="button" class="btn-close" aria-label="Close"></button>
    <h2 class="myclass"><strong> ${meal.strMeal} </strong></h2>
    <hr>
    <h3 class="myclasses"><strong>Ingredients:</strong></h3>
    <ul> ${fetchingredients(meal)}</ul>
    <hr>
    <h3 class="myclasses"><strong>Instructions:</strong></h3>
    <h6 class="mclass"> ${meal.strInstructions}</h6>`
    content.classList.remove("hide");
    let btnclose = document.querySelector(".btn-close");
    btnclose.addEventListener("click", () => {
        content.classList.add("hide");
    })

};
let fetchingredients = (meal) => {
    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        if (ingredient) {
            let measure = meal[`strMeasure${i}`];
            ingredients += `<li> <b>${measure} ${ingredient} </b></li>`;
        }
        else {
            break;
        }
    };
    return ingredients;
}

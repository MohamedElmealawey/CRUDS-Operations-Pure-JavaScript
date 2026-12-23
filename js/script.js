var title=document.querySelector("#title");
var count=document.querySelector("#count");
var category=document.querySelector("#category");
var price=document.querySelector("#price");
var taxes=document.querySelector("#taxes");
var ads=document.querySelector("#ads");
var discount=document.querySelector("#discount");
var total=document.querySelector("#total");
var submit=document.querySelector("#sub");
var tbody=document.querySelector("#tbody");
var search=document.querySelector("#search");


var Result;
var mood="create";
var tmp;

function clearData(){
    title.value="";
    count.value="";
    category.value="";
    price.value="";
    ads.value="";
    taxes.value="";
    discount.value=""
    total.innerHTML="";
}

function getTotal(){
    if(price.value!==""){
        Result=(+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML=Result;
        total.style.background="#040";
    }else{
        total.innerHTML=""
        total.style.background="#a00d02";
    }
}

let dataPro;

if(localStorage.Products!=null){
    dataPro=JSON.parse(localStorage.Products);
}else{
    dataPro=[];
}

function newProduct(){
    var product={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        category:category.value,
        count:count.value,
        total:Result
    }

    if(title.value!=="" && price.value!=="" && taxes.value!=="" && category.value!==""){
        if(mood=="create"){
            if(count.value>1){
                if(count.value>100){
                    alert("Up to limit");
                }else{
                    for(var i=0;i<count.value;i++){
                        dataPro.push(product)
                    }
                }
            }else{
                dataPro.push(product);
            }
        }else{
            dataPro[tmp]=product;
            mood="create";
            submit.innerHTML="create";
            total.style.background="#a00d02";
            count.style.display="block";
        }
    }

    localStorage.setItem("Products",JSON.stringify(dataPro));
    showData();
    clearData();
}

submit.addEventListener("click",newProduct);


function showData(){
    let table='';

    for(var i=0;i<dataPro.length;i++){
        table+=`
            <tr>    
                <td>${i+1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].category}</td>
                <td>${dataPro[i].total}</td>
                <td><button><i class='bx bxs-edit' onclick="updateProduct(${i})"></i></button></td>
                <td><button><i class='bx bxs-trash' onclick="deleteProduct(${i})"></i></button></td>
            </tr>
        `
    }

    tbody.innerHTML=table;
    var btndelete=document.getElementById("deleteAll");
    btndelete.style.margin="10px 0";
    if(dataPro.length>0){
        btndelete.innerHTML=`
        <button onclick="deleteAll(${i})">Delete All(${dataPro.length})</button>
        `
    }else{
        btndelete.innerHTML="";
    }
}
window.addEventListener("load",showData);

function deleteProduct(i){
    dataPro.splice(i,1);
    localStorage.Products=JSON.stringify(dataPro);
    showData();
}

function deleteAll(){
    localStorage.clear();
    dataPro.splice(0);
    showData();
}

function updateProduct(i){
    title.value=dataPro[i].title;
    price.value=dataPro[i].price;
    taxes.value=dataPro[i].taxes;
    ads.value=dataPro[i].ads;
    discount.value=dataPro[i].discount;
    category.value=dataPro[i].category;
    getTotal();
    total.style.background="#040";
    count.style.display="none";
    submit.innerHTML="Update";
    mood="update";
    tmp=i;
    window.scrollTo(0,0);
}

let searchMood="title";

function getsearchMood(id){
    if(id=="title"){
        searchMood="title";
        search.placeholder="Search By Title";
    }else{
        searchMood="category";
        search.placeholder="Search By Catergory";
    }
    search.focus();
    search.value="";
    showData();
}

function searchData(value){
    let table="";
    if(searchMood == 'title'){
        for(var i=0;i<dataPro.length;i++){
            if(dataPro[i].title.includes(value)){
                table+=`
                    <tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].category}</td>
                        <td>${dataPro[i].total}</td>
                        <td><button><i class='bx bxs-trash' onclick="deleteProduct(${i})"></i></button></td>
                        <td><button><i class='bx bxs-edit' onclick="updateProduct(${i})"></i></button></td>
                    </tr>
                `
            }
        }
        tbody.innerHTML=table;
    }else if(searchMood == 'category'){
        for(var i=0;i<dataPro.length;i++){
            if(dataPro[i].category.includes(value)){
                table+=`
                    <tr>
                        <td>${i+1}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].category}</td>
                        <td>${dataPro[i].total}</td>
                        <td><button><i class='bx bxs-trash' onclick="deleteProduct(${i})"></i></button></td>
                        <td><button><i class='bx bxs-edit' onclick="updateProduct(${i})"></i></button></td>
                    </tr>
                `
            }
        }
    }
}
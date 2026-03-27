let products=JSON.parse(localStorage.getItem("products"))||[];
let nextId=1;
function renderProducts(){
    let str="";
    if(products.length==0){
            document.getElementById("emptyState").style.display="block";
    }
    for(let i=0;i<products.length;i++){
        str+=` <tr id="row-SPJ806NEC">
                <td>${i+1}</td>
                <td class="td-name">${products[i].name}</td>
                 <td class="td-price">${products[i].price}</td>
                 <td class="center" style="font-weight: 700">${products[i].quantity}</td>
                 <td class="td-id">${products[i].quantity>0?"Còn hàng":"Hết hàng"}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${products[i].id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del"onclick="deleteProduct(${products[i].id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`
    }
    document.getElementById("tbody").innerHTML=str;
}
renderProducts();
let isEdit=null;
document.getElementById("btnSubmit").addEventListener("click",(e)=>{
    e.preventDefault();
     if (isEdit !== null) {
        updateProduct(); 
    } else {
        submitForm(e);   
    }
});
function submitForm(e){
    e.preventDefault();
    let name=document.getElementById("iName").value;
    let price=document.getElementById("iPrice").value;
    let quantity=document.getElementById("iStock").value;
    if(name==""){
        alert("Tên sản phẩm không được để trống"); 
        return

    }
    for(let i=0;i<products.length;i++){
        if(products[i].name==name){
            alert("Tên sản phẩm đã tồn tại");
            return;
        }
    }
    if(price<0){
        alert("Giá bán phải >0");
        return;
    }
    if(quantity<0){
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0");
        return;
    }
    let product={
        id:nextId++,
        name:name,
        price:price,
        quantity:quantity,
    }
    products.push(product);
    alert("Thêm sản phẩm thành công");
    localStorage.setItem("products",JSON.stringify(products));
      renderProducts();
}

function editProduct(id){
    let product=products.find(p=>p.id===id);
    if(!product) return;
    document.getElementById("iName").value=product.name;
    document.getElementById("iPrice").value=product.price;
    document.getElementById("iStock").value=product.quantity;
    document.getElementById("formTitle").textContent="Chỉnh sửa sản phẩm";
    document.getElementById("btnSubmit").textContent="Lưu thay đổi";
    isEdit=id;
}
function updateProduct(){
     let name=document.getElementById("iName").value.trim();
    let price=document.getElementById("iPrice").value;
    let quantity=document.getElementById("iStock").value;
    let product=products.find(p=>p.id===isEdit);
    if(product){
        product.name=name;
        product.price=price;
        product.quantity=quantity;
    }
    renderProducts();
    resetForm();
     alert("Cập nhật thành công");
      localStorage.setItem("products",JSON.stringify(products))
}
function resetForm(){
    isEdit=null;
    document.getElementById("iName").value="";
    document.getElementById("iPrice").value="";
    document.getElementById("iStock").value="";
    document.getElementById("formTitle").textContent="Thêm sản phẩm mới";
    document.getElementById("btnSubmit").textContent="Thêm sản phẩm";
}


function deleteProduct(id){
    for(let i=0;i<products.length;i++){
        if(products[i].id==id){
            const confirmed = confirm(`Bạn có chắc muốn xóa sản phẩm "${products[i].name}" không?`);
             if (!confirmed) return;
            products.splice(i,1);
            break;
        }
    }
     if(isEdit){
        resetForm();
    }
    renderProducts();
    localStorage.setItem("products",JSON.stringify(products))
}
document.getElementById("searchInput").addEventListener("input",(e)=>{
    e.preventDefault();
    searchProduct();
})
function searchProduct(){
    let search=document.getElementById("searchInput").value.toLowerCase().trim();
    let result=products.filter(p=>p.name.toLowerCase().includes(search));
    if(result.length==0){
         document.getElementById("emptyState").textContent="Không tìm thấy sản phẩm phù hợp";
        document.getElementById("emptyState").style.display="block";
    }
         document.getElementById("tbody").innerHTML=result.map((products,i)=>
           ` <tr id="row-SPJ806NEC">
                <td>${i+1}</td>
                <td class="td-name">${products.name}</td>
                 <td class="td-price">${products.price}</td>
                 <td class="center" style="font-weight: 700">${products.quantity}</td>
                 <td class="td-id">${products.quantity>0?"Còn hàng":"Hết hàng"}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${products.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del"onclick="deleteProduct(${products.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`
         ).join("");  
}
function sortUpPrice(){
    let sortByPrice=products.sort((a,b)=>a.price-b.price);
     if(sortByPrice){
         document.getElementById("tbody").innerHTML=sortByPrice.map((products,i)=>
           ` <tr id="row-SPJ806NEC">
                <td>${i+1}</td>
                <td class="td-name">${products.name}</td>
                 <td class="td-price">${products.price}</td>
                 <td class="center" style="font-weight: 700">${products.quantity}</td>
                 <td class="td-id">${products.quantity>0?"Còn hàng":"Hết hàng"}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${products.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del"onclick="deleteProduct(${products.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`
         ).join("");
    }
}
function sortDownPrice(){
    let sortByPrice=products.sort((a,b)=>b.price-a.price);
     if(sortByPrice){
         document.getElementById("tbody").innerHTML=sortByPrice.map((products,i)=>
           ` <tr id="row-SPJ806NEC">
                <td>${i+1}</td>
                <td class="td-name">${products.name}</td>
                 <td class="td-price">${products.price}</td>
                 <td class="center" style="font-weight: 700">${products.quantity}</td>
                 <td class="td-id">${products.quantity>0?"Còn hàng":"Hết hàng"}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${products.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del"onclick="deleteProduct(${products.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`
         ).join("");
    }
}
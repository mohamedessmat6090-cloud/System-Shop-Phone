



const products =  ['iphone x', 'Iphone 17' ,'Iphone 12' ];
const prices =[400, 900, 500];
const stockQty =[5,7,10];

 const showProducts = ()=>{
console.clear();

   products.forEach( (el,index )=>{
 console.log(index + 1 + '-' + el +' => '+ prices[index]+ '$'+ ' => '+stockQty[index]+'PCs');


} );


 };

 const AddNewProduct = ()=>{
let newPhoneName =prompt('Please Enter new Phone Name');
let newPhoneprice =+prompt('Please Enter new Phone Price');
prices.push(newPhoneprice);
products.push(newPhoneName);
showProducts();
 };

const AddNewProductAtStart = ()=>{
let newPhoneName =prompt('Please Enter new Phone Name');
products.unshift(newPhoneName);
showProducts();



};

const editPhoneName = ()=>{
let index = prompt('Please Enter phone No you want to Update') -1;
let newValue =prompt('Please Enter new Phone Name');
products[index]=newValue;
showProducts();

};

const editPhoneprice = ()=>{
    let index = prompt('Please Enter phone No you want to Update') -1;
let newValue =prompt('Please Enter new Phone Price');
prices[index]=newValue;
showProducts();
}

const RemovePhone = ()=>{

    let index = +prompt('Please Enter Phone index you want to Remove')-1;
products.splice(index,1);
showProducts();

};

const editPhoneQty = ()=>{
    let index = prompt('Please Enter phone No you want to Update') -1;
let newValue =prompt('Please Enter new Phone quantity');
stockQty[index]=newValue;
showProducts();
}

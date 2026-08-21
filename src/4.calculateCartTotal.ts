
type products = {
    name :string
    price : number
}





const calculateCartTotal = (products: products[]):number=>{

    const total:number = products.reduce((sum , item) => sum +  item.price , 0 )


    return total

}

const products = [
    { name: "Keyboard", price: 1500 },
    { name: "Mouse", price: 800 },
    { name: "USB Cable", price: 300 }
];


console.log(calculateCartTotal(products))
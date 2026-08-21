interface Product {
    name : string
    price : number
    category : string

}

const findProducts = (products : Product [] , category : string):Product[] =>{

    const filterProduct:Product[] = products.filter((product:Product)=> product.category === category)

    return filterProduct

}
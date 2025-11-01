
let x=[
  {name:"pen",stock:41},
  {name:"pencil",stock:11},
  {name:"eraser",stock:0}
];
console.log(x);
function stock()
{
 let a= x.filter(value => value.stock >0).map(value => value.name);
 console.log(a);
 
}
stock();


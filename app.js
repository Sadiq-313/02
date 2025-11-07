
// //------------------------Create a new array containing only the names of employees earning more than 50,000.//------------------------


 const Empoyee = [
     {name:"ALi", id:2324 , salary: 80000 },
     {name:"sadiq", id:2323 , salary: 22000},
    {name:"john", id:2326 , salary: 64000  },
    {name:"preter", id:2325 , salary: 40000  },
    {name:"barth", id:2327 , salary: 56000  }
 ]  

let Bettersalary = Empoyee.filter(function(fe){

    if (fe.salary < 50000) {
        
        return fe 
    }
}
)

console.log(Bettersalary)
// pick partial
interface User{
    id:string;
    name:string;
    ageuse:string;
    email:string;
    password:string;
}
type UpdateProps = Pick< User,'name'|'age'|'email'>
type UpdatePropsoptional = Partial<UpdateProps>

function updateUser(updateProps:UpdatePropsoptional){

}
updateUser({
    name:"asd",

    email:"123"

})
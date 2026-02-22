type gooduser ={
    name:string;
    gift :string;
};
type baduser={
     name:string;
    ip:string;
}
type mainuser = gooduser | baduser
const realuser: mainuser = {
    name:"latesh",
    gift:"iii",
    ip:"kkkk",

};
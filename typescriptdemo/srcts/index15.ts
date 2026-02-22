type Employee5={
    name:string;
    startDate:string;
};
type Manager5={
    name:string;
    department:string;
};
type Teamlead = Employee5 & Manager5;
let e:Employee5={
    name:"hakirat",
    startDate:"01-02-2003"
}
let m5:Manager5={
    name:"harkirat",
    department:"extc"
}
let t5: Teamlead={
    name:"hakirat",
    startDate:"09-08-2006",
    department:"extc"
}
// union

interface Manager {
    name: string;
    age: number;
}
interface MyEmployee {
    name: string;
    department: string;
}

type TeamLead = Manager & MyEmployee;

let t: TeamLead = {
    name: "hakirat",
    age: 21,
    department: "asdad"
};

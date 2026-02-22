interface User10 {
    name: string;
    age: number;
};

function sumofAge(user1: User10, user2: User10) {
    return user1.age + user2.age;
}

const userage = sumofAge(
    {
        name: 'Taro',
        age: 20
    },
    {
        name: 'Jiro',
        age: 30
    }
);

console.log(userage);

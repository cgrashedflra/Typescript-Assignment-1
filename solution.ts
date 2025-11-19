type StringNumberBoolean = string | number | boolean;

const formatValue = (value: StringNumberBoolean): StringNumberBoolean => {
       if (typeof value === "string") {
        return value.toUpperCase();
       } else if (typeof value === "number") {
        return value * 10;
       } else {
        return !value;
       }
};

type StringOrArray = string | any[];

const getLength = (data: StringOrArray): number => {
   return data.length;
};

class Person {
    public constructor(public name: string, public age: number) {}
    getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
};

type Item = {
  title: string;
  rating: number;
};

const filterByRating = (input: Item[]): Item[] => {
  return input.filter(item => item.rating >= 4);
};

type item = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function filterActiveUsers(input: item[]): item[] {
   return input.filter(item => item.isActive);
};

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails(input: Book) {
    console.log(`Title: ${input.title}, Author: ${input.author}, Published: ${input.publishedYear}, Available: ${input.isAvailable ? "Yes" : "No"}`);
}

function getUniqueValues<T extends string | number>(
  arr1: T[],
  arr2: T[]
): T[] {
  const taken: { [key: string]: true } = {};
  const uniqueArr: T[] = [];

  function addValue(value: T) {
    const key = String(value);
    if (!taken[key]) {
      taken[key] = true;
      uniqueArr[uniqueArr.length] = value;
    }
  }

  for (let i = 0; i < arr1.length; i++) addValue(arr1[i]!);
  for (let i = 0; i < arr2.length; i++) addValue(arr2[i]!);

  return uniqueArr;
}

type Products = {
    name: string,
    price: number,
    quantity: number,
    discount?: number;
}

const calculateTotalPrice = (products: Products[]): number => {
     return products.reduce((count, item)=> {
      let Price = item.discount ? item.price - (item.price * item.discount)/100 : item.price;
       return count + Price * item.quantity;
    }, 0)
}
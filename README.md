TypeScript–এ Union আর Intersection টাইপ আসলে কী কাজে লাগে?
TypeScript ব্যবহার করতে গেলে একটা জিনিস খুব কাজে লাগে — ভ্যারিয়েবল বা অবজেক্ট ঠিক কোন টাইপের হবে সেটা আগে থেকেই বলে দেয়া। এর মধ্যে দুইটা গুরুত্বপূর্ণ টাইপ সিস্টেম আছে: Union (|) আর Intersection (&)।
দুটোই শুনতে একই মনে হলেও কাজ আলাদা।

Union Types (|) : মানে OR, একটার বদলে আরেকটা হতে পারে
Union basically মানে হলো—একটা ভ্যারিয়েবল একাধিক রকমের হতে পারে।
যেমন ধরেন, একটা id কখনো number হতে পারে, কখনো string।
let id: string | number;
id = 101;        // ঠিক আছে
id = "USER_101"; // এটাও ঠিক

ফাংশনেও একইভাবে কাজ করে:
function printId(id: string | number) {
if (typeof id === "string") {
console.log(`আইডি: ${id.toUpperCase()}`);
} else {
console.log(`আইডি নম্বর: ${id}`);
}
}

আরেকটু রিয়েল-লাইক example ধরুন API থেকে success বা error দুটোই আসতে পারে:
type Success = {
status: "success";
data: string;
};

type Error = {
status: "error";
message: string;
};

type Response = Success | Error;

Union basically flexibility দেয় — এটা অথবা ওইটা।

Intersection Types (&) : মানে AND, সব মিলিয়ে একটাই Type
Intersection একটু ভিন্ন। এখানে আমরা চাই–একটা টাইপ যেন অনেকগুলো টাইপের property একসাথে ধরে রাখে।
type Person = { name: string; age: number };
type Employee = { employeeId: string; department: string };

type EmployeePerson = Person & Employee;

এখন EmployeePerson-এ সব property লাগবেই:
const employee: EmployeePerson = {
name: "রহিম",
age: 30,
employeeId: "EMP001",
department: "IT"
};

Real-life এ অনেক জায়গায় ব্যবহার হয়—যেমন একটা user-এর BasicInfo + Address + Contact সব একসাথে লাগতে পারে:
type CompleteProfile = BasicInfo & Address & Contact;

Union vs Intersection খুব সহজে
Union (|) : হয় এটা, না হয় ওটা

Intersection (&) : দুটোই একসাথে লাগবে

এটুকু মনে রাখলেই চলবে।

Interface আর Type–এর পার্থক্য।
TypeScript-এ নিজের মতো custom টাইপ বানানোর দুটো উপায় আছে:
১) Interface
২) Type alias
দুটো অনেকটাই একই কাজ করে, কিন্তু কিছু জায়গায় পার্থক্য আছে।

Interface : object/class এর shape define করতে দারুণ
Interface বেশি ব্যবহার হয় object structure বোঝাতে:
interface User {
name: string;
age: number;
email: string;
}

এটা মূলত “এই অবজেক্টের ভিতর কি কি থাকবে” সেটা বলে দেয়।

Type : আরো flexible, primitive/union/tuple সব করে
Type দিয়ে object তো define করা যায়ই, সাথে আরো অনেক কিছু:
type User = {
name: string;
age: number;
email: string;
};

কিন্তু Type বেশি useful যখন union/tuple/primitive দরকার হয়।

পার্থক্য গুলা সহজভাবে ব্যাখ্যা
১. Declaration Merging : Interface merge হয়, Type হয় না
Means একই নামে interface দুবার লিখলে combine হয়ে যায়:
interface Animal {
name: string;
}

interface Animal {
age: number;
}

Type-এ করলে error।

২. Union/Intersection : Type খুব সহজে পারে
Interface দিয়ে union type করা যায় না:
type Status = "pending" | "approved" | "rejected";

৩. Tuple : শুধুই Type এ
type Point = [number, number];

৪. Extends vs & .
Interface : extends ব্যবহার করে
Type : intersection (&) ব্যবহার করে
দুটোই “inherit” এর মতো কাজ করে।

৫. Primitive alias : Type পারে, Interface পারে না
type ID = string;

কখন কোনটা ব্যবহার করবেন? (summary)
Interface : যখন কোনো object বা class এর structure বানাতে হবে

Type : যখন union, tuple, primitive, complex টাইপ দরকার

Simple rule:
object : interface, বাকি সব : type

Real-life idea (easy to remember)
API response : Type (কারণ union লাগে)

React props : Interface

Database model : Interface

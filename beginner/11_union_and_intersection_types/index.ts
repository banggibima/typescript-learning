// Lesson union_and_intersection_types: Union, Intersection, dan Narrowing
//
// Apa yang dipelajari:
// - Union type dengan operator |
// - Intersection type dengan operator &
// - Literal type
// - Narrowing dasar memakai typeof dan in
// - Discriminated union sederhana
//
// Output yang diharapkan:
// Format id dari dua tipe berbeda, data employee hasil intersection,
// arah yang valid, hewan yang bergerak sesuai kemampuannya, dan luas bangun.

console.log("=== Union ===");
type Id = string | number;

function formatId(id: Id): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return `#${id}`;
}
console.log(`formatId("abc") = ${formatId("abc")}`);
console.log(`formatId(42)    = ${formatId(42)}`);

console.log("=== Intersection ===");
type Person = { name: string; age: number };
type Employee = Person & { employeeId: number; department: string };

const employee: Employee = {
  name: "Ana",
  age: 30,
  employeeId: 7,
  department: "Engineering",
};
console.log(employee);

console.log("=== Literal Type ===");
type Direction = "north" | "south" | "east" | "west";

function move(direction: Direction): string {
  return `bergerak ke ${direction}`;
}
console.log(move("north"));
console.log(move("east"));
// move("up"); // error: "up" bukan bagian dari Direction

console.log("=== Narrowing dengan in ===");
type Bird = { fly: () => string };
type Fish = { swim: () => string };

function moveAnimal(animal: Bird | Fish): string {
  if ("fly" in animal) {
    return animal.fly();
  }
  return animal.swim();
}

const bird: Bird = { fly: () => "burung terbang" };
const fish: Fish = { swim: () => "ikan berenang" };
console.log(moveAnimal(bird));
console.log(moveAnimal(fish));

console.log("=== Discriminated Union ===");
type Shape =
  { kind: "circle"; radius: number } | { kind: "square"; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
  }
}

const shapes: Shape[] = [
  { kind: "circle", radius: 2 },
  { kind: "square", side: 3 },
];
for (const shape of shapes) {
  console.log(`${shape.kind} -> luas ${area(shape).toFixed(2)}`);
}
export {};
